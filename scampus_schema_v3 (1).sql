-- ================================================================
-- S-CAMPUS ENTERPRISE MASTER SCHEMA  v3.0  (COMPLETE & FINAL)
-- PostgreSQL 15+
-- ================================================================
-- Modules
--   01  Tenants & configuration
--   02  RBAC — features / actions / permissions
--   03  Users & authentication
--   04  Profile extensions  (students, faculty, drivers, parents,
--                            wardens, librarians, placement officers)
--   05  Academic structure  (colleges → depts → programs → batches → sections → subjects)
--   06  Timetable
--   07  Attendance
--   08  Examinations
--   09  Finance
--   10  Transport
--   11  Hostel
--   12  Library
--   13  Leave management
--   14  Placement
--   15  Approvals
--   16  Notifications
--   17  Complaints
--   18  Audit logging
--   Functions, triggers, RLS, indexes
-- ================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- ================================================================
-- ENUM TYPES
-- ================================================================
CREATE TYPE trip_status        AS ENUM ('SCHEDULED','IN_PROGRESS','COMPLETED','CANCELLED');
CREATE TYPE pass_status        AS ENUM ('ACTIVE','EXPIRED','SUSPENDED','PENDING');
CREATE TYPE effect_type        AS ENUM ('ALLOW','DENY');
CREATE TYPE complaint_status   AS ENUM ('OPEN','IN_PROGRESS','RESOLVED','CLOSED');
CREATE TYPE approval_status    AS ENUM ('PENDING','APPROVED','REJECTED','CANCELLED');
CREATE TYPE leave_status       AS ENUM ('PENDING','APPROVED','REJECTED','CANCELLED','WITHDRAWN');
CREATE TYPE placement_status   AS ENUM ('APPLIED','SHORTLISTED','SELECTED','REJECTED','OFFER_ACCEPTED','OFFER_DECLINED');
CREATE TYPE exam_result_grade  AS ENUM ('O','A+','A','B+','B','C','RA','AB');
CREATE TYPE student_status     AS ENUM ('ACTIVE','GRADUATED','DROPPED','SUSPENDED','ON_LEAVE');
CREATE TYPE gender_type        AS ENUM ('MALE','FEMALE','OTHER','PREFER_NOT_TO_SAY');
CREATE TYPE hostel_type        AS ENUM ('BOYS','GIRLS','MIXED');
CREATE TYPE book_condition     AS ENUM ('NEW','GOOD','FAIR','POOR','DAMAGED');
CREATE TYPE notification_channel AS ENUM ('APP','EMAIL','SMS','PUSH');

-- ================================================================
-- 01  TENANTS & CONFIGURATION
-- ================================================================
CREATE TABLE tenants (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(150) NOT NULL,
    code        VARCHAR(50)  UNIQUE NOT NULL,
    domain      VARCHAR(150),
    logo_url    TEXT,
    timezone    VARCHAR(60)  DEFAULT 'Asia/Kolkata',
    is_active   BOOLEAN      DEFAULT TRUE,
    settings    JSONB        DEFAULT '{}',
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

-- ================================================================
-- 02  RBAC — FEATURES / ACTIONS / PERMISSIONS
-- ================================================================
CREATE TABLE features (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id   UUID         REFERENCES features(id),
    code        VARCHAR(100) UNIQUE NOT NULL,
    name        VARCHAR(150),
    level       INT          NOT NULL DEFAULT 1,
    sort_order  INT          DEFAULT 0
);

CREATE INDEX idx_features_parent ON features(parent_id);

CREATE TABLE actions (
    id      UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    code    VARCHAR(50) UNIQUE NOT NULL,
    name    VARCHAR(100)
);

CREATE TABLE feature_permissions (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    feature_id  UUID         NOT NULL REFERENCES features(id) ON DELETE CASCADE,
    action_id   UUID         NOT NULL REFERENCES actions(id),
    code        VARCHAR(150) UNIQUE NOT NULL
);

CREATE INDEX idx_fp_feature ON feature_permissions(feature_id);
CREATE INDEX idx_fp_action  ON feature_permissions(action_id);

CREATE TABLE profiles (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id   UUID         NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    code        VARCHAR(50),
    name        VARCHAR(100),
    is_system   BOOLEAN      DEFAULT FALSE,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(tenant_id, code)
);

CREATE INDEX idx_profiles_tenant ON profiles(tenant_id);

CREATE TABLE profile_permissions (
    profile_id              UUID REFERENCES profiles(id) ON DELETE CASCADE,
    feature_permission_id   UUID REFERENCES feature_permissions(id) ON DELETE CASCADE,
    PRIMARY KEY(profile_id, feature_permission_id)
);

CREATE INDEX idx_pp_profile ON profile_permissions(profile_id);

-- ================================================================
-- 03  USERS & AUTHENTICATION
-- ================================================================
CREATE TABLE users (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id       UUID         NOT NULL REFERENCES tenants(id),
    profile_id      UUID         REFERENCES profiles(id),
    first_name      VARCHAR(80),
    last_name       VARCHAR(80),
    email           VARCHAR(120) UNIQUE,
    phone           VARCHAR(20),
    gender          gender_type,
    date_of_birth   DATE,
    avatar_url      TEXT,
    address         TEXT,
    is_active       BOOLEAN      DEFAULT TRUE,
    last_login_at   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_users_tenant  ON users(tenant_id);
CREATE INDEX idx_users_profile ON users(profile_id);
CREATE INDEX idx_users_email   ON users(email);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY users_tenant_isolation ON users
    USING (tenant_id = current_setting('app.tenant_id', true)::UUID);

CREATE TABLE user_auth (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    password_hash   TEXT         NOT NULL,
    must_change_pw  BOOLEAN      DEFAULT FALSE,
    failed_attempts INT          DEFAULT 0,
    locked_until    TIMESTAMPTZ,
    pw_reset_token  TEXT,
    pw_reset_expiry TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  TEXT         NOT NULL,
    device_type VARCHAR(30),
    ip_address  INET,
    user_agent  TEXT,
    expires_at  TIMESTAMPTZ  NOT NULL,
    revoked_at  TIMESTAMPTZ,
    created_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_refresh_user    ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_expires ON refresh_tokens(expires_at) WHERE revoked_at IS NULL;

-- User-level permission overrides (ALLOW or DENY on top of profile)
CREATE TABLE user_permissions (
    id                      UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    feature_permission_id   UUID         NOT NULL REFERENCES feature_permissions(id),
    effect                  effect_type  NOT NULL DEFAULT 'ALLOW',
    granted_by              UUID         REFERENCES users(id),
    created_at              TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(user_id, feature_permission_id)
);

CREATE INDEX idx_up_user ON user_permissions(user_id);

-- ================================================================
-- 04  PROFILE EXTENSIONS
-- ================================================================

-- 04-A  STUDENT PROFILES
CREATE TABLE students (
    id              UUID           PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID           NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    roll_number     VARCHAR(30)    UNIQUE,
    section_id      UUID,          -- FK added after sections table created
    batch_id        UUID,          -- FK added after batches table created
    admitted_on     DATE,
    status          student_status DEFAULT 'ACTIVE',
    blood_group     VARCHAR(5),
    nationality     VARCHAR(60)    DEFAULT 'Indian',
    created_at      TIMESTAMPTZ    DEFAULT NOW(),
    updated_at      TIMESTAMPTZ    DEFAULT NOW()
);

CREATE INDEX idx_students_user    ON students(user_id);
CREATE INDEX idx_students_section ON students(section_id);
CREATE INDEX idx_students_batch   ON students(batch_id);
CREATE INDEX idx_students_status  ON students(status);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
CREATE POLICY students_tenant_isolation ON students
    USING (user_id IN (
        SELECT id FROM users
        WHERE tenant_id = current_setting('app.tenant_id', true)::UUID
    ));

-- 04-B  PARENT PROFILES
CREATE TABLE parent_profiles (
    id                  UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    occupation          VARCHAR(100),
    employer            VARCHAR(150),
    annual_income_range VARCHAR(30),
    emergency_phone     VARCHAR(20)  NOT NULL,
    alternate_phone     VARCHAR(20),
    relation_type       VARCHAR(30)  NOT NULL,  -- FATHER, MOTHER, GUARDIAN, OTHER
    can_pickup          BOOLEAN      DEFAULT TRUE,
    preferred_contact   VARCHAR(20)  DEFAULT 'PHONE', -- PHONE, EMAIL, WHATSAPP
    created_at          TIMESTAMPTZ  DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_parent_profiles_user ON parent_profiles(user_id);

-- Parent ↔ Student link (one parent can have multiple children, one student can have multiple parents)
CREATE TABLE parent_student_links (
    id          UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id   UUID    NOT NULL REFERENCES parent_profiles(id) ON DELETE CASCADE,
    student_id  UUID    NOT NULL REFERENCES students(id)        ON DELETE CASCADE,
    is_primary  BOOLEAN DEFAULT FALSE,
    UNIQUE(parent_id, student_id)
);

CREATE INDEX idx_psl_parent  ON parent_student_links(parent_id);
CREATE INDEX idx_psl_student ON parent_student_links(student_id);

-- 04-C  FACULTY PROFILES
CREATE TABLE faculty_profiles (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    department_id   UUID,        -- FK added after departments table created
    designation     VARCHAR(100),
    employee_code   VARCHAR(30)  UNIQUE,
    qualification   VARCHAR(150),
    specialization  VARCHAR(150),
    joined_on       DATE,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_faculty_dept ON faculty_profiles(department_id);

-- 04-D  DRIVER PROFILES
CREATE TABLE driver_profiles (
    id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id          UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    license_number   VARCHAR(50)  UNIQUE NOT NULL,
    license_type     VARCHAR(30),                 -- LMV, HMV, TRANSPORT
    license_expiry   DATE         NOT NULL,
    experience_years INT          DEFAULT 0,
    badge_number     VARCHAR(30)  UNIQUE,
    created_at       TIMESTAMPTZ  DEFAULT NOW(),
    updated_at       TIMESTAMPTZ  DEFAULT NOW()
);

-- 04-E  WARDEN PROFILES
CREATE TABLE warden_profiles (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    hostel_id       UUID,        -- FK added after hostels table created
    quarters_room   VARCHAR(20),
    on_call_phone   VARCHAR(20)  NOT NULL,
    shift_timing    VARCHAR(50),
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_warden_hostel ON warden_profiles(hostel_id);

-- 04-F  LIBRARIAN PROFILES
CREATE TABLE librarian_profiles (
    id                  UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    section_in_charge   VARCHAR(80),
    max_issue_override  INT          DEFAULT 3,  -- max books they can authorize beyond default
    created_at          TIMESTAMPTZ  DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  DEFAULT NOW()
);

-- 04-G  PLACEMENT OFFICER PROFILES
CREATE TABLE placement_officer_profiles (
    id                  UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID         NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    department_scope    UUID[]       DEFAULT '{}',  -- dept UUIDs they manage
    target_batch_year   INT,
    linkedin_url        VARCHAR(200),
    created_at          TIMESTAMPTZ  DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  DEFAULT NOW()
);

-- ================================================================
-- 05  ACADEMIC STRUCTURE
-- ================================================================
CREATE TABLE colleges (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id   UUID         NOT NULL REFERENCES tenants(id),
    name        VARCHAR(150) NOT NULL,
    code        VARCHAR(30)  UNIQUE NOT NULL,
    address     TEXT,
    phone       VARCHAR(20),
    email       VARCHAR(120),
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_colleges_tenant ON colleges(tenant_id);

CREATE TABLE academic_years (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id   UUID         NOT NULL REFERENCES tenants(id),
    label       VARCHAR(20)  NOT NULL,           -- '2024-25'
    start_date  DATE         NOT NULL,
    end_date    DATE         NOT NULL,
    is_current  BOOLEAN      DEFAULT FALSE,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(tenant_id, label)
);

CREATE INDEX idx_academic_years_tenant  ON academic_years(tenant_id);
CREATE INDEX idx_academic_years_current ON academic_years(is_current) WHERE is_current = TRUE;

CREATE TABLE departments (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id      UUID         NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
    name            VARCHAR(150) NOT NULL,
    code            VARCHAR(30),
    hod_user_id     UUID         REFERENCES users(id),
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_departments_college ON departments(college_id);

-- Back-fill FK on faculty_profiles now that departments exists
ALTER TABLE faculty_profiles
    ADD CONSTRAINT fk_faculty_dept
    FOREIGN KEY (department_id) REFERENCES departments(id);

CREATE TABLE programs (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id   UUID         NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    name            VARCHAR(150) NOT NULL,
    code            VARCHAR(30),
    duration_years  INT,
    degree_level    VARCHAR(20)  CHECK (degree_level IN ('UG','PG','PhD','Diploma','Certificate')),
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_programs_dept ON programs(department_id);

CREATE TABLE batches (
    id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    program_id       UUID         NOT NULL REFERENCES programs(id),
    academic_year_id UUID         NOT NULL REFERENCES academic_years(id),
    name             VARCHAR(80),
    created_at       TIMESTAMPTZ  DEFAULT NOW(),
    updated_at       TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(program_id, academic_year_id)
);

CREATE INDEX idx_batches_program ON batches(program_id);

CREATE TABLE sections (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_id    UUID         NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    name        VARCHAR(20)  NOT NULL,
    capacity    INT,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_sections_batch ON sections(batch_id);

-- Back-fill FKs on students now that sections & batches exist
ALTER TABLE students
    ADD CONSTRAINT fk_students_section FOREIGN KEY (section_id) REFERENCES sections(id),
    ADD CONSTRAINT fk_students_batch   FOREIGN KEY (batch_id)   REFERENCES batches(id);

CREATE TABLE subjects (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id   UUID         NOT NULL REFERENCES departments(id),
    program_id      UUID         REFERENCES programs(id),
    name            VARCHAR(150) NOT NULL,
    code            VARCHAR(30)  UNIQUE,
    credits         NUMERIC(3,1),
    subject_type    VARCHAR(20)  CHECK (subject_type IN ('THEORY','LAB','ELECTIVE','PROJECT')),
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_subjects_dept    ON subjects(department_id);
CREATE INDEX idx_subjects_program ON subjects(program_id);

-- ================================================================
-- 06  TIMETABLE
-- ================================================================
CREATE TABLE timetable_slots (
    id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    section_id       UUID         NOT NULL REFERENCES sections(id)      ON DELETE CASCADE,
    subject_id       UUID         NOT NULL REFERENCES subjects(id),
    faculty_id       UUID         REFERENCES faculty_profiles(id),
    academic_year_id UUID         NOT NULL REFERENCES academic_years(id),
    day_of_week      SMALLINT     NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
    start_time       TIME         NOT NULL,
    end_time         TIME         NOT NULL,
    room             VARCHAR(50),
    is_active        BOOLEAN      DEFAULT TRUE,
    created_at       TIMESTAMPTZ  DEFAULT NOW(),
    updated_at       TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_tt_section ON timetable_slots(section_id);
CREATE INDEX idx_tt_faculty ON timetable_slots(faculty_id);
CREATE INDEX idx_tt_day     ON timetable_slots(day_of_week);

CREATE TABLE timetable_change_logs (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    slot_id         UUID         NOT NULL REFERENCES timetable_slots(id),
    changed_by      UUID         NOT NULL REFERENCES users(id),
    change_date     DATE         NOT NULL,
    old_faculty_id  UUID         REFERENCES faculty_profiles(id),
    new_faculty_id  UUID         REFERENCES faculty_profiles(id),
    reason          TEXT,
    created_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_ttcl_slot ON timetable_change_logs(slot_id);

-- ================================================================
-- 07  ATTENDANCE
-- ================================================================
CREATE TABLE attendance_sessions (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    slot_id         UUID         NOT NULL REFERENCES timetable_slots(id),
    session_date    DATE         NOT NULL,
    taken_by        UUID         NOT NULL REFERENCES users(id),
    is_finalized    BOOLEAN      DEFAULT FALSE,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(slot_id, session_date)
);

CREATE INDEX idx_att_sessions_slot ON attendance_sessions(slot_id);
CREATE INDEX idx_att_sessions_date ON attendance_sessions(session_date);

CREATE TABLE attendance_records (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id  UUID         NOT NULL REFERENCES attendance_sessions(id) ON DELETE CASCADE,
    student_id  UUID         NOT NULL REFERENCES students(id),
    status      VARCHAR(10)  NOT NULL CHECK (status IN ('PRESENT','ABSENT','LATE','EXCUSED')),
    remarks     TEXT,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(session_id, student_id)
);

CREATE INDEX idx_att_records_session ON attendance_records(session_id);
CREATE INDEX idx_att_records_student ON attendance_records(student_id);

ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY att_records_tenant_isolation ON attendance_records
    USING (student_id IN (
        SELECT s.id FROM students s
        JOIN users u ON u.id = s.user_id
        WHERE u.tenant_id = current_setting('app.tenant_id', true)::UUID
    ));

-- Materialized view: per-student subject-level summary
CREATE MATERIALIZED VIEW mv_student_attendance_summary AS
SELECT
    ar.student_id,
    ts.subject_id,
    COUNT(*)                                                          AS total_sessions,
    SUM(CASE WHEN ar.status = 'PRESENT' THEN 1 ELSE 0 END)           AS present_count,
    ROUND(
        100.0 * SUM(CASE WHEN ar.status = 'PRESENT' THEN 1 ELSE 0 END)
        / NULLIF(COUNT(*), 0), 2
    )                                                                  AS attendance_pct
FROM attendance_records ar
JOIN attendance_sessions att ON att.id = ar.session_id
JOIN timetable_slots     ts  ON ts.id  = att.slot_id
GROUP BY ar.student_id, ts.subject_id;

CREATE UNIQUE INDEX idx_mv_att_unique  ON mv_student_attendance_summary(student_id, subject_id);
CREATE INDEX        idx_mv_att_student ON mv_student_attendance_summary(student_id);

-- ================================================================
-- 08  EXAMINATIONS
-- ================================================================
CREATE TABLE exam_events (
    id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    academic_year_id UUID         NOT NULL REFERENCES academic_years(id),
    name             VARCHAR(150) NOT NULL,
    exam_type        VARCHAR(30)  CHECK (exam_type IN ('INTERNAL','SEMESTER','SUPPLEMENTARY','PRACTICAL')),
    start_date       DATE,
    end_date         DATE,
    created_at       TIMESTAMPTZ  DEFAULT NOW(),
    updated_at       TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_exam_events_year ON exam_events(academic_year_id);

CREATE TABLE exam_schedules (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id    UUID         NOT NULL REFERENCES exam_events(id) ON DELETE CASCADE,
    subject_id  UUID         NOT NULL REFERENCES subjects(id),
    section_id  UUID         REFERENCES sections(id),
    exam_date   DATE         NOT NULL,
    start_time  TIME,
    end_time    TIME,
    hall_number VARCHAR(30),
    max_marks   NUMERIC(6,2),
    created_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_exam_sched_event   ON exam_schedules(event_id);
CREATE INDEX idx_exam_sched_subject ON exam_schedules(subject_id);
CREATE INDEX idx_exam_sched_date    ON exam_schedules(exam_date);

CREATE TABLE hall_tickets (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id  UUID         NOT NULL REFERENCES students(id),
    event_id    UUID         NOT NULL REFERENCES exam_events(id),
    seat_number VARCHAR(20),
    issued_at   TIMESTAMPTZ  DEFAULT NOW(),
    is_valid    BOOLEAN      DEFAULT TRUE,
    UNIQUE(student_id, event_id)
);

CREATE INDEX idx_hall_student ON hall_tickets(student_id);
CREATE INDEX idx_hall_event   ON hall_tickets(event_id);

CREATE TABLE exam_results (
    id              UUID              PRIMARY KEY DEFAULT gen_random_uuid(),
    schedule_id     UUID              NOT NULL REFERENCES exam_schedules(id),
    student_id      UUID              NOT NULL REFERENCES students(id),
    marks_obtained  NUMERIC(6,2),
    grade           exam_result_grade,
    is_passed       BOOLEAN,
    published_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ       DEFAULT NOW(),
    updated_at      TIMESTAMPTZ       DEFAULT NOW(),
    UNIQUE(schedule_id, student_id)
);

CREATE INDEX idx_results_student  ON exam_results(student_id);
CREATE INDEX idx_results_schedule ON exam_results(schedule_id);

ALTER TABLE exam_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY results_tenant_isolation ON exam_results
    USING (student_id IN (
        SELECT s.id FROM students s
        JOIN users u ON u.id = s.user_id
        WHERE u.tenant_id = current_setting('app.tenant_id', true)::UUID
    ));

CREATE TABLE revaluation_requests (
    id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    result_id     UUID         NOT NULL REFERENCES exam_results(id),
    student_id    UUID         NOT NULL REFERENCES students(id),
    reason        TEXT,
    status        VARCHAR(20)  DEFAULT 'PENDING',
    revised_marks NUMERIC(6,2),
    resolved_by   UUID         REFERENCES users(id),
    created_at    TIMESTAMPTZ  DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_reval_student ON revaluation_requests(student_id);

-- ================================================================
-- 09  FINANCE
-- ================================================================
CREATE TABLE fee_structures (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    program_id       UUID          NOT NULL REFERENCES programs(id),
    academic_year_id UUID          NOT NULL REFERENCES academic_years(id),
    fee_type         VARCHAR(60)   NOT NULL,   -- TUITION, HOSTEL, TRANSPORT, LIBRARY
    amount           NUMERIC(12,2) NOT NULL,
    due_date         DATE,
    late_fee_per_day NUMERIC(8,2)  DEFAULT 0,
    created_at       TIMESTAMPTZ   DEFAULT NOW(),
    updated_at       TIMESTAMPTZ   DEFAULT NOW()
);

CREATE TABLE fee_invoices (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id       UUID          NOT NULL REFERENCES students(id),
    fee_structure_id UUID          REFERENCES fee_structures(id),
    invoice_number   VARCHAR(30)   UNIQUE NOT NULL,
    total_amount     NUMERIC(12,2) NOT NULL,
    paid_amount      NUMERIC(12,2) DEFAULT 0,
    due_date         DATE,
    status           VARCHAR(20)   DEFAULT 'UNPAID',
    created_at       TIMESTAMPTZ   DEFAULT NOW(),
    updated_at       TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_invoices_student ON fee_invoices(student_id);
CREATE INDEX idx_invoices_status  ON fee_invoices(status);

CREATE TABLE payments (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id       UUID          NOT NULL REFERENCES fee_invoices(id),
    amount           NUMERIC(12,2) NOT NULL,
    payment_method   VARCHAR(30),
    transaction_ref  VARCHAR(100),
    paid_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    gateway_response JSONB,
    created_at       TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_payments_invoice ON payments(invoice_id);
CREATE INDEX idx_payments_date    ON payments(paid_at);

CREATE TABLE scholarships (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    name             VARCHAR(150)  NOT NULL,
    provider         VARCHAR(100),
    amount           NUMERIC(12,2),
    criteria_json    JSONB,
    academic_year_id UUID          REFERENCES academic_years(id),
    created_at       TIMESTAMPTZ   DEFAULT NOW(),
    updated_at       TIMESTAMPTZ   DEFAULT NOW()
);

CREATE TABLE scholarship_allocations (
    id             UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    scholarship_id UUID          NOT NULL REFERENCES scholarships(id),
    student_id     UUID          NOT NULL REFERENCES students(id),
    amount_granted NUMERIC(12,2),
    status         VARCHAR(20)   DEFAULT 'PENDING',
    approved_by    UUID          REFERENCES users(id),
    created_at     TIMESTAMPTZ   DEFAULT NOW(),
    updated_at     TIMESTAMPTZ   DEFAULT NOW(),
    UNIQUE(scholarship_id, student_id)
);

CREATE TABLE fee_waivers (
    id            UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id    UUID          NOT NULL REFERENCES fee_invoices(id),
    student_id    UUID          NOT NULL REFERENCES students(id),
    waiver_amount NUMERIC(12,2) NOT NULL,
    reason        TEXT,
    approved_by   UUID          REFERENCES users(id),
    created_at    TIMESTAMPTZ   DEFAULT NOW(),
    updated_at    TIMESTAMPTZ   DEFAULT NOW()
);

-- ================================================================
-- 10  TRANSPORT
-- ================================================================
CREATE TABLE transport_routes (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id   UUID         NOT NULL REFERENCES tenants(id),
    name        VARCHAR(120) NOT NULL,
    code        VARCHAR(50)  UNIQUE,
    is_active   BOOLEAN      DEFAULT TRUE,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_routes_tenant ON transport_routes(tenant_id);

CREATE TABLE route_stops (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id    UUID         NOT NULL REFERENCES transport_routes(id) ON DELETE CASCADE,
    stop_name   VARCHAR(150) NOT NULL,
    stop_order  INT          NOT NULL,
    latitude    NUMERIC(10,7),
    longitude   NUMERIC(10,7),
    landmark    VARCHAR(150),
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    UNIQUE(route_id, stop_order)
);

CREATE INDEX idx_stops_route ON route_stops(route_id);

CREATE TABLE buses (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id       UUID         NOT NULL REFERENCES tenants(id),
    vehicle_number  VARCHAR(30)  UNIQUE NOT NULL,
    make            VARCHAR(60),
    model           VARCHAR(60),
    capacity        INT,
    fuel_type       VARCHAR(20),
    insurance_expiry DATE,
    fitness_expiry   DATE,
    is_active       BOOLEAN      DEFAULT TRUE,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_buses_tenant ON buses(tenant_id);

CREATE TABLE bus_maintenance_logs (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    bus_id           UUID          NOT NULL REFERENCES buses(id),
    maintenance_type VARCHAR(60),
    description      TEXT,
    cost             NUMERIC(10,2),
    performed_at     DATE          NOT NULL,
    next_due_at      DATE,
    created_at       TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_maint_bus ON bus_maintenance_logs(bus_id);

-- driver_profiles already created in section 04-D
CREATE TABLE driver_route_assignments (
    id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    driver_id     UUID         NOT NULL REFERENCES driver_profiles(id),
    route_id      UUID         NOT NULL REFERENCES transport_routes(id),
    bus_id        UUID         REFERENCES buses(id),
    assigned_from DATE         NOT NULL,
    assigned_to   DATE,
    is_active     BOOLEAN      DEFAULT TRUE,
    created_at    TIMESTAMPTZ  DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_dra_driver ON driver_route_assignments(driver_id);
CREATE INDEX idx_dra_route  ON driver_route_assignments(route_id);

CREATE TABLE bus_passes (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         NOT NULL REFERENCES users(id),
    route_id    UUID         NOT NULL REFERENCES transport_routes(id),
    stop_id     UUID         REFERENCES route_stops(id),
    valid_from  DATE         NOT NULL,
    valid_to    DATE         NOT NULL,
    status      pass_status  DEFAULT 'PENDING',
    amount      NUMERIC(10,2),
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_pass_user    ON bus_passes(user_id);
CREATE INDEX idx_pass_route   ON bus_passes(route_id);
CREATE INDEX idx_pass_active  ON bus_passes(status) WHERE status = 'ACTIVE';
CREATE INDEX idx_pass_validity ON bus_passes(valid_from, valid_to) WHERE status = 'ACTIVE';

CREATE TABLE route_pricing (
    id             UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id       UUID          NOT NULL REFERENCES transport_routes(id),
    stop_id        UUID          NOT NULL REFERENCES route_stops(id),
    amount         NUMERIC(10,2) NOT NULL,
    effective_from DATE          NOT NULL,
    effective_to   DATE,
    UNIQUE(route_id, stop_id, effective_from)
);

CREATE TABLE trips (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id    UUID         NOT NULL REFERENCES transport_routes(id),
    bus_id      UUID         NOT NULL REFERENCES buses(id),
    driver_id   UUID         NOT NULL REFERENCES driver_profiles(id),
    trip_date   DATE         NOT NULL,
    direction   VARCHAR(10)  CHECK (direction IN ('INBOUND','OUTBOUND')),
    status      trip_status  DEFAULT 'SCHEDULED',
    started_at  TIMESTAMPTZ,
    ended_at    TIMESTAMPTZ,
    created_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_trip_date  ON trips(trip_date);
CREATE INDEX idx_trip_route ON trips(route_id);
CREATE INDEX idx_trip_bus   ON trips(bus_id);

CREATE TABLE trip_boarding_records (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id     UUID         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    user_id     UUID         NOT NULL REFERENCES users(id),
    stop_id     UUID         REFERENCES route_stops(id),
    boarded_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    UNIQUE(trip_id, user_id)
);

CREATE INDEX idx_tbr_trip ON trip_boarding_records(trip_id);
CREATE INDEX idx_tbr_user ON trip_boarding_records(user_id);

CREATE TABLE trip_stop_logs (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id     UUID         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    stop_id     UUID         NOT NULL REFERENCES route_stops(id),
    arrived_at  TIMESTAMPTZ,
    departed_at TIMESTAMPTZ,
    created_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_tsl_trip ON trip_stop_logs(trip_id);

CREATE TABLE bus_live_locations (
    id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    bus_id      UUID          NOT NULL REFERENCES buses(id),
    trip_id     UUID          REFERENCES trips(id),
    latitude    NUMERIC(10,7) NOT NULL,
    longitude   NUMERIC(10,7) NOT NULL,
    speed_kmh   NUMERIC(5,2),
    recorded_at TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_live_bus  ON bus_live_locations(bus_id, recorded_at DESC);
CREATE INDEX idx_live_trip ON bus_live_locations(trip_id);

CREATE TABLE trip_incidents (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id     UUID         NOT NULL REFERENCES trips(id),
    reported_by UUID         NOT NULL REFERENCES users(id),
    description TEXT         NOT NULL,
    severity    VARCHAR(20)  CHECK (severity IN ('LOW','MEDIUM','HIGH','CRITICAL')),
    resolved_at TIMESTAMPTZ,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE pre_trip_checklists (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id     UUID         NOT NULL UNIQUE REFERENCES trips(id),
    driver_id   UUID         NOT NULL REFERENCES driver_profiles(id),
    checks_json JSONB        NOT NULL DEFAULT '{}',
    is_cleared  BOOLEAN      DEFAULT FALSE,
    checked_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_ptc_trip ON pre_trip_checklists(trip_id);

-- ================================================================
-- 11  HOSTEL
-- ================================================================
CREATE TABLE hostels (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id   UUID         NOT NULL REFERENCES tenants(id),
    name        VARCHAR(150) NOT NULL,
    type        hostel_type,
    warden_id   UUID         REFERENCES warden_profiles(id),  -- typed properly
    total_rooms INT,
    created_at  TIMESTAMPTZ  DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_hostels_tenant ON hostels(tenant_id);

-- Back-fill FK on warden_profiles now that hostels exists
ALTER TABLE warden_profiles
    ADD CONSTRAINT fk_warden_hostel
    FOREIGN KEY (hostel_id) REFERENCES hostels(id);

CREATE TABLE hostel_rooms (
    id           UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    hostel_id    UUID         NOT NULL REFERENCES hostels(id) ON DELETE CASCADE,
    room_number  VARCHAR(20)  NOT NULL,
    floor        INT,
    capacity     INT          NOT NULL DEFAULT 2,
    room_type    VARCHAR(20),              -- SINGLE, DOUBLE, TRIPLE
    is_available BOOLEAN      DEFAULT TRUE,
    UNIQUE(hostel_id, room_number)
);

CREATE INDEX idx_hostel_rooms_hostel ON hostel_rooms(hostel_id);
CREATE INDEX idx_hostel_rooms_avail  ON hostel_rooms(is_available) WHERE is_available = TRUE;

CREATE TABLE hostel_allotments (
    id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id       UUID         NOT NULL REFERENCES students(id),
    room_id          UUID         NOT NULL REFERENCES hostel_rooms(id),
    academic_year_id UUID         NOT NULL REFERENCES academic_years(id),
    allotted_from    DATE         NOT NULL,
    allotted_to      DATE,
    is_active        BOOLEAN      DEFAULT TRUE,
    created_at       TIMESTAMPTZ  DEFAULT NOW(),
    updated_at       TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_allotments_student ON hostel_allotments(student_id);
CREATE INDEX idx_allotments_room    ON hostel_allotments(room_id);

CREATE TABLE hostel_gate_logs (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id  UUID         NOT NULL REFERENCES students(id),
    direction   VARCHAR(5)   CHECK (direction IN ('IN','OUT')),
    logged_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    logged_by   UUID         REFERENCES users(id)
);

CREATE INDEX idx_gate_logs_student ON hostel_gate_logs(student_id);
CREATE INDEX idx_gate_logs_time    ON hostel_gate_logs(logged_at);

CREATE TABLE night_out_requests (
    id          UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id  UUID            NOT NULL REFERENCES students(id),
    from_date   DATE            NOT NULL,
    to_date     DATE            NOT NULL,
    reason      TEXT,
    status      approval_status DEFAULT 'PENDING',
    approved_by UUID            REFERENCES users(id),
    created_at  TIMESTAMPTZ     DEFAULT NOW(),
    updated_at  TIMESTAMPTZ     DEFAULT NOW()
);

CREATE INDEX idx_night_out_student ON night_out_requests(student_id);

-- ================================================================
-- 12  LIBRARY
-- ================================================================
CREATE TABLE library_books (
    id             UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    title          VARCHAR(250) NOT NULL,
    authors        TEXT[],
    isbn           VARCHAR(20)  UNIQUE,
    publisher      VARCHAR(150),
    published_year INT,
    subject_id     UUID         REFERENCES subjects(id),
    category       VARCHAR(80),
    created_at     TIMESTAMPTZ  DEFAULT NOW(),
    updated_at     TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_books_isbn  ON library_books(isbn);
CREATE INDEX idx_books_title ON library_books USING GIN (to_tsvector('english', title));

CREATE TABLE book_copies (
    id           UUID           PRIMARY KEY DEFAULT gen_random_uuid(),
    book_id      UUID           NOT NULL REFERENCES library_books(id) ON DELETE CASCADE,
    accession_no VARCHAR(30)    UNIQUE NOT NULL,
    condition    book_condition  DEFAULT 'GOOD',
    is_available BOOLEAN        DEFAULT TRUE,
    created_at   TIMESTAMPTZ    DEFAULT NOW(),
    updated_at   TIMESTAMPTZ    DEFAULT NOW()
);

CREATE INDEX idx_copies_book  ON book_copies(book_id);
CREATE INDEX idx_copies_avail ON book_copies(is_available) WHERE is_available = TRUE;

CREATE TABLE book_issues (
    id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    copy_id     UUID          NOT NULL REFERENCES book_copies(id),
    user_id     UUID          NOT NULL REFERENCES users(id),
    issued_by   UUID          REFERENCES librarian_profiles(id),
    issued_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    due_at      TIMESTAMPTZ   NOT NULL,
    returned_at TIMESTAMPTZ,
    fine_amount NUMERIC(8,2)  DEFAULT 0,
    fine_paid   BOOLEAN       DEFAULT FALSE,
    created_at  TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_issues_copy    ON book_issues(copy_id);
CREATE INDEX idx_issues_user    ON book_issues(user_id);
CREATE INDEX idx_issues_overdue ON book_issues(due_at) WHERE returned_at IS NULL;

-- ================================================================
-- 13  LEAVE MANAGEMENT
-- ================================================================
CREATE TABLE leave_policies (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id       UUID         NOT NULL REFERENCES tenants(id),
    profile_id      UUID         REFERENCES profiles(id),
    leave_type      VARCHAR(50)  NOT NULL,   -- CASUAL, MEDICAL, EARNED, MATERNITY
    days_per_year   INT          NOT NULL,
    carry_forward   BOOLEAN      DEFAULT FALSE,
    max_consecutive INT,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE leave_requests (
    id             UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id        UUID          NOT NULL REFERENCES users(id),
    leave_type     VARCHAR(50)   NOT NULL,
    from_date      DATE          NOT NULL,
    to_date        DATE          NOT NULL,
    days_requested NUMERIC(4,1),
    reason         TEXT,
    document_url   TEXT,
    status         leave_status  DEFAULT 'PENDING',
    approved_by    UUID          REFERENCES users(id),
    created_at     TIMESTAMPTZ   DEFAULT NOW(),
    updated_at     TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_leave_req_user   ON leave_requests(user_id);
CREATE INDEX idx_leave_req_status ON leave_requests(status);

CREATE TABLE leave_balances (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id          UUID          NOT NULL REFERENCES users(id),
    academic_year_id UUID          NOT NULL REFERENCES academic_years(id),
    leave_type       VARCHAR(50)   NOT NULL,
    entitled         NUMERIC(4,1)  NOT NULL,
    used             NUMERIC(4,1)  DEFAULT 0,
    UNIQUE(user_id, academic_year_id, leave_type)
);

CREATE INDEX idx_leave_bal_user ON leave_balances(user_id);

-- ================================================================
-- 14  PLACEMENT
-- ================================================================
CREATE TABLE companies (
    id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    name          VARCHAR(150) NOT NULL,
    industry      VARCHAR(80),
    website       VARCHAR(200),
    contact_email VARCHAR(120),
    contact_phone VARCHAR(20),
    created_at    TIMESTAMPTZ  DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE placement_drives (
    id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id       UUID          NOT NULL REFERENCES companies(id),
    academic_year_id UUID          NOT NULL REFERENCES academic_years(id),
    managed_by       UUID          REFERENCES placement_officer_profiles(id),
    title            VARCHAR(150)  NOT NULL,
    job_role         VARCHAR(100),
    package_lpa      NUMERIC(8,2),
    eligibility_json JSONB,
    drive_date       DATE,
    status           VARCHAR(20)   DEFAULT 'UPCOMING',
    created_at       TIMESTAMPTZ   DEFAULT NOW(),
    updated_at       TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_drives_company ON placement_drives(company_id);
CREATE INDEX idx_drives_year    ON placement_drives(academic_year_id);
CREATE INDEX idx_drives_officer ON placement_drives(managed_by);

CREATE TABLE placement_applications (
    id         UUID              PRIMARY KEY DEFAULT gen_random_uuid(),
    drive_id   UUID              NOT NULL REFERENCES placement_drives(id),
    student_id UUID              NOT NULL REFERENCES students(id),
    status     placement_status  DEFAULT 'APPLIED',
    applied_at TIMESTAMPTZ       DEFAULT NOW(),
    updated_at TIMESTAMPTZ       DEFAULT NOW(),
    UNIQUE(drive_id, student_id)
);

CREATE INDEX idx_apps_drive   ON placement_applications(drive_id);
CREATE INDEX idx_apps_student ON placement_applications(student_id);

CREATE TABLE placement_rounds (
    id           UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    drive_id     UUID         NOT NULL REFERENCES placement_drives(id) ON DELETE CASCADE,
    round_number INT          NOT NULL,
    round_type   VARCHAR(50)  CHECK (round_type IN ('APTITUDE','CODING','GROUP_DISCUSSION','TECHNICAL','HR')),
    scheduled_at TIMESTAMPTZ,
    UNIQUE(drive_id, round_number)
);

CREATE INDEX idx_rounds_drive ON placement_rounds(drive_id);

CREATE TABLE placement_round_results (
    id             UUID              PRIMARY KEY DEFAULT gen_random_uuid(),
    round_id       UUID              NOT NULL REFERENCES placement_rounds(id),
    application_id UUID              NOT NULL REFERENCES placement_applications(id),
    status         placement_status  DEFAULT 'APPLIED',
    score          NUMERIC(6,2),
    feedback       TEXT,
    created_at     TIMESTAMPTZ       DEFAULT NOW(),
    updated_at     TIMESTAMPTZ       DEFAULT NOW(),
    UNIQUE(round_id, application_id)
);

CREATE TABLE placement_offers (
    id             UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID         NOT NULL REFERENCES placement_applications(id),
    package_lpa    NUMERIC(8,2),
    joining_date   DATE,
    offer_letter_url TEXT,
    status         VARCHAR(20)  DEFAULT 'PENDING',
    created_at     TIMESTAMPTZ  DEFAULT NOW(),
    updated_at     TIMESTAMPTZ  DEFAULT NOW()
);

-- ================================================================
-- 15  APPROVALS (generic multi-step workflow engine)
-- ================================================================
CREATE TABLE approval_workflows (
    id         UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    code       VARCHAR(50)  UNIQUE NOT NULL,
    name       VARCHAR(120),
    steps_json JSONB,
    created_at TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE approval_instances (
    id           UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    workflow_id  UUID            NOT NULL REFERENCES approval_workflows(id),
    entity_type  VARCHAR(50)     NOT NULL,  -- 'leave_request', 'night_out', etc.
    entity_id    UUID            NOT NULL,
    current_step INT             DEFAULT 1,
    status       approval_status DEFAULT 'PENDING',
    initiated_by UUID            REFERENCES users(id),
    metadata     JSONB,
    created_at   TIMESTAMPTZ     DEFAULT NOW(),
    updated_at   TIMESTAMPTZ     DEFAULT NOW()
);

CREATE INDEX idx_ai_entity   ON approval_instances(entity_type, entity_id);
CREATE INDEX idx_ai_workflow ON approval_instances(workflow_id);
CREATE INDEX idx_ai_status   ON approval_instances(status) WHERE status = 'PENDING';

CREATE TABLE approval_step_logs (
    id          UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID            NOT NULL REFERENCES approval_instances(id) ON DELETE CASCADE,
    step_number INT             NOT NULL,
    actioned_by UUID            NOT NULL REFERENCES users(id),
    action      approval_status NOT NULL,
    remarks     TEXT,
    actioned_at TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_asl_instance ON approval_step_logs(instance_id);

-- ================================================================
-- 16  NOTIFICATIONS
-- ================================================================
CREATE TABLE notification_templates (
    id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    code          VARCHAR(80)  UNIQUE NOT NULL,
    title         VARCHAR(200),
    body_template TEXT,
    channels      notification_channel[] DEFAULT '{APP}',
    created_at    TIMESTAMPTZ  DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE notifications (
    id          UUID                 PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID                 NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    template_id UUID                 REFERENCES notification_templates(id),
    title       VARCHAR(200),
    body        TEXT,
    channel     notification_channel DEFAULT 'APP',
    is_read     BOOLEAN              DEFAULT FALSE,
    read_at     TIMESTAMPTZ,
    created_at  TIMESTAMPTZ          DEFAULT NOW()
);

CREATE INDEX idx_notif_user   ON notifications(user_id, is_read);
CREATE INDEX idx_notif_unread ON notifications(user_id) WHERE is_read = FALSE;
CREATE INDEX idx_notif_date   ON notifications(created_at DESC);

CREATE TABLE broadcast_messages (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    sent_by         UUID         NOT NULL REFERENCES users(id),
    title           VARCHAR(200),
    body            TEXT,
    audience_filter JSONB,
    sent_at         TIMESTAMPTZ  DEFAULT NOW(),
    created_at      TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_broadcast_sent ON broadcast_messages(sent_at DESC);

-- ================================================================
-- 17  COMPLAINTS
-- ================================================================
CREATE TABLE complaints (
    id          UUID             PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID             NOT NULL REFERENCES users(id),
    category    VARCHAR(60),
    description TEXT             NOT NULL,
    status      complaint_status DEFAULT 'OPEN',
    assigned_to UUID             REFERENCES users(id),
    resolved_at TIMESTAMPTZ,
    created_at  TIMESTAMPTZ      DEFAULT NOW(),
    updated_at  TIMESTAMPTZ      DEFAULT NOW()
);

CREATE INDEX idx_complaints_user     ON complaints(user_id);
CREATE INDEX idx_complaints_status   ON complaints(status);
CREATE INDEX idx_complaints_assigned ON complaints(assigned_to) WHERE assigned_to IS NOT NULL;

CREATE TABLE complaint_comments (
    id           UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    complaint_id UUID         NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
    commented_by UUID         NOT NULL REFERENCES users(id),
    comment      TEXT         NOT NULL,
    is_internal  BOOLEAN      DEFAULT FALSE,
    created_at   TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_cc_complaint ON complaint_comments(complaint_id);

-- ================================================================
-- 18  AUDIT LOGGING
-- ================================================================
CREATE TABLE audit_logs (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    table_name  TEXT         NOT NULL,
    record_id   UUID         NOT NULL,
    action      VARCHAR(10)  NOT NULL CHECK (action IN ('INSERT','UPDATE','DELETE')),
    changed_by  UUID         REFERENCES users(id),
    changed_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_table   ON audit_logs(table_name, record_id);
CREATE INDEX idx_audit_changed ON audit_logs(changed_at DESC);
CREATE INDEX idx_audit_user    ON audit_logs(changed_by);

CREATE TABLE audit_log_details (
    id          UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
    audit_id    UUID  NOT NULL REFERENCES audit_logs(id) ON DELETE CASCADE,
    column_name TEXT  NOT NULL,
    old_value   TEXT,
    new_value   TEXT
);

CREATE INDEX idx_ald_audit ON audit_log_details(audit_id);

-- ================================================================
-- AUDIT TRIGGER FUNCTION  (field-level diffs)
-- ================================================================
CREATE OR REPLACE FUNCTION fn_audit()
RETURNS TRIGGER AS $$
DECLARE
    v_audit   UUID;
    v_col     TEXT;
    v_old_rec JSONB;
    v_new_rec JSONB;
BEGIN
    INSERT INTO audit_logs(table_name, record_id, action, changed_by)
    VALUES (
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        TG_OP,
        NULLIF(current_setting('app.user_id', true), '')::UUID
    )
    RETURNING id INTO v_audit;

    IF TG_OP = 'UPDATE' THEN
        v_old_rec := to_jsonb(OLD);
        v_new_rec := to_jsonb(NEW);
        FOR v_col IN SELECT key FROM jsonb_each_text(v_new_rec) LOOP
            IF (v_old_rec ->> v_col) IS DISTINCT FROM (v_new_rec ->> v_col) THEN
                INSERT INTO audit_log_details(audit_id, column_name, old_value, new_value)
                VALUES (v_audit, v_col, v_old_rec ->> v_col, v_new_rec ->> v_col);
            END IF;
        END LOOP;
    ELSIF TG_OP = 'DELETE' THEN
        v_old_rec := to_jsonb(OLD);
        FOR v_col IN SELECT key FROM jsonb_each_text(v_old_rec) LOOP
            INSERT INTO audit_log_details(audit_id, column_name, old_value, new_value)
            VALUES (v_audit, v_col, v_old_rec ->> v_col, NULL);
        END LOOP;
    ELSE
        v_new_rec := to_jsonb(NEW);
        FOR v_col IN SELECT key FROM jsonb_each_text(v_new_rec) LOOP
            INSERT INTO audit_log_details(audit_id, column_name, old_value, new_value)
            VALUES (v_audit, v_col, NULL, v_new_rec ->> v_col);
        END LOOP;
    END IF;

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Apply triggers to every critical table
DO $$
DECLARE
    t TEXT;
BEGIN
    FOR t IN SELECT unnest(ARRAY[
        'users','students','parent_profiles','faculty_profiles',
        'driver_profiles','warden_profiles','librarian_profiles',
        'placement_officer_profiles',
        'bus_passes','payments','exam_results',
        'hostel_allotments','book_issues','leave_requests',
        'placement_offers','complaints'
    ]) LOOP
        EXECUTE format(
            'CREATE TRIGGER trg_%s_audit
             AFTER INSERT OR UPDATE OR DELETE ON %s
             FOR EACH ROW EXECUTE FUNCTION fn_audit();',
            t, t
        );
    END LOOP;
END;
$$;

-- ================================================================
-- JWT PAYLOAD BUILDER
-- Merges profile-level perms + user-level ALLOW/DENY overrides
-- ================================================================
CREATE OR REPLACE FUNCTION fn_build_jwt(p_user UUID)
RETURNS JSONB AS $$
DECLARE
    perms TEXT[];
    u_rec RECORD;
BEGIN
    SELECT tenant_id, profile_id INTO u_rec FROM users WHERE id = p_user;

    SELECT ARRAY_AGG(DISTINCT fp.code ORDER BY fp.code)
    INTO perms
    FROM (
        SELECT fp.id, fp.code
        FROM profile_permissions pp
        JOIN feature_permissions fp ON fp.id = pp.feature_permission_id
        WHERE pp.profile_id = u_rec.profile_id

        EXCEPT

        SELECT fp.id, fp.code
        FROM user_permissions up
        JOIN feature_permissions fp ON fp.id = up.feature_permission_id
        WHERE up.user_id = p_user AND up.effect = 'DENY'

        UNION

        SELECT fp.id, fp.code
        FROM user_permissions up
        JOIN feature_permissions fp ON fp.id = up.feature_permission_id
        WHERE up.user_id = p_user AND up.effect = 'ALLOW'
    ) fp;

    RETURN jsonb_build_object(
        'sub',         p_user,
        'tenant_id',   u_rec.tenant_id,
        'permissions', COALESCE(perms, ARRAY[]::TEXT[]),
        'iat',         EXTRACT(EPOCH FROM NOW())::BIGINT
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ================================================================
-- UTILITY — refresh attendance materialized view
-- ================================================================
CREATE OR REPLACE FUNCTION fn_refresh_attendance_summary()
RETURNS VOID AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_student_attendance_summary;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ================================================================
-- END OF SCHEMA
-- ================================================================

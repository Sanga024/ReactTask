import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext.jsx';

const EMPTY = { name: '', studentId: '', major: '', gpa: '', courses: '' };

/**
 * AddStudentForm — validated form that adds a new student to StudentContext.
 * Shows inline errors; auto-dismisses success toast after 3s.
 */
function AddStudentForm({ onClose }) {
  const { students, addStudent } = useStudents();
  const [fields, setFields]   = useState(EMPTY);
  const [errors, setErrors]   = useState({});
  const [success, setSuccess] = useState(false);

  // ── Task 4: Auto-dismiss notification ──
  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => setSuccess(false), 3000);
    return () => clearTimeout(t);
  }, [success]);

  const validate = () => {
    const errs = {};

    if (!fields.name.trim())
      errs.name = 'Full name is required.';

    if (!fields.studentId.trim())
      errs.studentId = 'Student ID is required.';
    else if (!/^\d+$/.test(fields.studentId))
      errs.studentId = 'Student ID must be numeric.';
    else if (students.some((s) => s.id === fields.studentId.trim()))
      errs.studentId = 'This Student ID already exists.';

    if (!fields.major.trim())
      errs.major = 'Major is required.';

    const gpaNum = parseFloat(fields.gpa);
    if (fields.gpa === '' || isNaN(gpaNum))
      errs.gpa = 'GPA is required.';
    else if (gpaNum < 0 || gpaNum > 4.0)
      errs.gpa = 'GPA must be between 0.0 and 4.0.';

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const newStudent = {
      id: fields.studentId.trim(),
      name: fields.name.trim(),
      avatar: '',
      gpa: parseFloat(parseFloat(fields.gpa).toFixed(2)),
      major: fields.major.trim(),
      courses: fields.courses
        ? fields.courses.split(',').map((c) => c.trim()).filter(Boolean)
        : [],
    };

    addStudent(newStudent);
    setFields(EMPTY);
    setErrors({});
    setSuccess(true);
  };

  const handleReset = () => {
    setFields(EMPTY);
    setErrors({});
  };

  return (
    <>
      {/* Task 4: Success toast */}
      {success && (
        <div className="success-toast">✅ Student added successfully!</div>
      )}

      <div className="add-student-panel">
        <h2>➕ Register New Student</h2>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name" name="name"
              value={fields.name}
              onChange={handleChange}
              placeholder="e.g. Ayesha Rahman"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="studentId">Student ID *</label>
            <input
              id="studentId" name="studentId"
              value={fields.studentId}
              onChange={handleChange}
              placeholder="e.g. 20241234 (numeric)"
              className={errors.studentId ? 'input-error' : ''}
            />
            {errors.studentId && <span className="field-error">{errors.studentId}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="major">Major *</label>
            <input
              id="major" name="major"
              value={fields.major}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
              className={errors.major ? 'input-error' : ''}
            />
            {errors.major && <span className="field-error">{errors.major}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="gpa">GPA (0.0 – 4.0) *</label>
            <input
              id="gpa" name="gpa"
              type="number" step="0.01" min="0" max="4"
              value={fields.gpa}
              onChange={handleChange}
              placeholder="e.g. 3.75"
              className={errors.gpa ? 'input-error' : ''}
            />
            {errors.gpa && <span className="field-error">{errors.gpa}</span>}
          </div>

          <div className="form-field" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="courses">Courses (comma-separated)</label>
            <input
              id="courses" name="courses"
              value={fields.courses}
              onChange={handleChange}
              placeholder="e.g. React, Node.js, MongoDB"
            />
          </div>
        </div>

        <div className="form-actions">
          <button className="btn-primary" onClick={handleSubmit}>Submit</button>
          <button className="btn-secondary" onClick={handleReset}>Reset</button>
          {onClose && (
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
          )}
        </div>
      </div>
    </>
  );
}

AddStudentForm.propTypes = {
  onClose: PropTypes.func,
};

AddStudentForm.defaultProps = {
  onClose: null,
};

export default AddStudentForm;

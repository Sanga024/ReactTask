import React from 'react';
import PropTypes from 'prop-types';
import CourseTag from '../../lab1/components/CourseTag.jsx';
import StatBadge from '../../lab1/components/StatBadge.jsx';
import { useStudents } from '../context/StudentContext.jsx';

const COURSE_COLORS = [
  '#4f46e5', '#0ea5e9', '#10b981', '#f59e0b',
  '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6',
];

/**
 * StudentCard (Lab3) — reads/writes via StudentContext, no prop drilling.
 */
function StudentCard({ name, id, avatar, gpa, major, courses }) {
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFav = !!favorites[id];

  const handleFav = () => toggleFavorite(id, !isFav);
  const initials = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <div className="student-card">
      <div className="student-card__header">
        <div className="student-card__avatar">
          {avatar ? <img src={avatar} alt={name} /> : <span>{initials}</span>}
        </div>
        <div className="student-card__info">
          <h3>{name}</h3>
          <span>ID: {id}</span>
        </div>
      </div>

      <div className="student-card__body">
        <div className="student-card__stats">
          <StatBadge label="GPA" value={gpa} variant="default" />
          <StatBadge label="Major" value={major} variant="accent" />
        </div>
        {courses && courses.length > 0 && (
          <div className="student-card__courses">
            <span className="courses-label">Enrolled Courses</span>
            {courses.map((course, i) => (
              <CourseTag key={course} courseName={course} color={COURSE_COLORS[i % COURSE_COLORS.length]} />
            ))}
          </div>
        )}
      </div>

      <div className="student-card__actions">
        <button className="remove-btn" onClick={() => removeStudent(id)}>✕ Remove</button>
        <button className="fav-btn" onClick={handleFav} title={isFav ? 'Unfavourite' : 'Favourite'}>
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string),
};

StudentCard.defaultProps = { avatar: '', courses: [] };

export default StudentCard;

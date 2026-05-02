import React from 'react';
import PropTypes from 'prop-types';

/**
 * CourseTag — styled pill/badge for a course name.
 */
function CourseTag({ courseName, color }) {
  return (
    <span className="course-tag" style={{ backgroundColor: color }}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};

CourseTag.defaultProps = {
  color: '#4f46e5',
};

export default CourseTag;

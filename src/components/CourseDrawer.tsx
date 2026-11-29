import { useEffect } from 'react';
import type { CourseItem } from '../types/quiz';

interface CourseDrawerProps {
  isOpen: boolean;
  courses: CourseItem[];
  selectedCourseId: string;
  onClose: () => void;
  onSelectCourse: (courseId: string) => void;
  onOpenAccessHistory: () => void;
}

export function CourseDrawer({
  isOpen,
  courses,
  selectedCourseId,
  onClose,
  onSelectCourse,
  onOpenAccessHistory,
}: CourseDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          className="drawer-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`lms-sidebar ${isOpen ? 'open' : ''}`}
        aria-label="Daftar Mata Kuliah"
      >
        <div className="sidebar-header">
          <h3>Daftar Mata Kuliah</h3>
          <button
            type="button"
            className="btn-icon close-drawer"
            onClick={onClose}
            aria-label="Tutup daftar mata kuliah"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="sidebar-user-summary">
          <strong>Rian Pratama</strong>
          <p className="txt-muted">NIM: 202410370311204 · Semester 4</p>
        </div>

        <ul className="course-list">
          {courses.map((course) => {
            const isActive = course.id === selectedCourseId;
            return (
              <li key={course.id}>
                <button
                  type="button"
                  className={`course-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onSelectCourse(course.id);
                    onClose();
                  }}
                >
                  <span className="course-code">{course.code}</span>
                  <span className="course-meta">
                    <strong>{course.name}</strong>
                    <span className="txt-sub">{course.lecturer}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="sidebar-footer-action">
          <button
            type="button"
            className="btn-sidebar-history"
            onClick={() => {
              onClose();
              onOpenAccessHistory();
            }}
          >
            Riwayat Akses Kuis (FR-08)
          </button>
        </div>
      </aside>
    </>
  );
}

import { useState } from 'react';

interface LecturerInstructionsProps {
  lecturerName: string;
  instructions: string[];
}

export function LecturerInstructions({
  lecturerName,
  instructions,
}: LecturerInstructionsProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="instructions-accordion-section" id="blockB6">
      <div className="accordion-card">
        <button
          type="button"
          className="accordion-trigger"
          aria-expanded={expanded}
          aria-controls="accordionContent"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="accordion-title-wrap">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span>Instruksi &amp; Tata Tertib Dosen</span>
          </span>
          <span className="accordion-chevron" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        <div className="accordion-content" id="accordionContent" hidden={!expanded}>
          <div className="accordion-body">
            <p>
              <strong>Dosen Pengampu:</strong> {lecturerName}
            </p>
            <ol>
              {instructions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

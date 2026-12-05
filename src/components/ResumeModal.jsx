import { useEffect } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="resume-modal" onClick={(event) => event.stopPropagation()}>
        <div className="resume-modal-header">
          <div className="resume-modal-title">
            <FileText size={16} aria-hidden="true" />
            <h2 id="resume-modal-title">{personalInfo.name} — Resume</h2>
          </div>

          <div className="resume-modal-actions">
            <a
              className="button button-secondary resume-modal-btn"
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={14} /> Open in Tab
            </a>
            <a
              className="button button-primary resume-modal-btn"
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
            >
              <Download size={14} /> Download PDF
            </a>
            <button
              type="button"
              className="resume-modal-close"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-modal-body">
          <iframe
            className="resume-iframe"
            src={`${personalInfo.resumeUrl}#view=FitH`}
            title={`${personalInfo.name} Resume PDF`}
          />
        </div>

        <div className="resume-modal-footer">
          <span>Having trouble viewing the embedded PDF on mobile?</span>
          <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer">
            Open PDF directly
          </a>
        </div>
      </div>
    </div>
  )
}

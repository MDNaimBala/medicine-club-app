import React from 'react';
import { LegalDocument } from '../types';

export interface LegalContentSectionProps {
  readonly document: LegalDocument;
  readonly className?: string;
}

export const LegalContentSection: React.FC<LegalContentSectionProps> = ({
  document,
  className = '',
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <p className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant mb-4">
        {document.intro}
      </p>
      <div className="space-y-4">
        {document.sections.map((sec) => (
          <div key={sec.id}>
            <h3 className="font-label-bold text-label-bold text-primary dark:text-primary-fixed-dim mb-1 uppercase tracking-wider">
              {sec.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant leading-relaxed">
              {sec.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegalContentSection;


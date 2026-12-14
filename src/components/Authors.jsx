import React from 'react';

import { LAST_NAME, isFirstAuthor } from './paper';

// Author string of a paper; when I am first author my name gets a dotted
// underline ("Bernardini et al." -> underlined "Bernardini").
const Authors = ({ paper }) => {
  const a = paper.authors || '';
  if (!isFirstAuthor(paper) || !a.toLowerCase().startsWith(LAST_NAME)) {
    return <>{a}</>;
  }
  const n = LAST_NAME.length;
  return (
    <>
      <span className="first-author" title="First author">
        {a.slice(0, n)}
      </span>
      {a.slice(n)}
    </>
  );
};

export default Authors;

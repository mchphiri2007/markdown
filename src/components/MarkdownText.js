import React from 'react';
import ReactMarkdown from 'react-markdown';

const MarkdownText = ({ textData }) => {
  return (
    <div className="Mark_taxt">
      <div className="innerDiv">
        <ReactMarkdown>{textData}</ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownText;

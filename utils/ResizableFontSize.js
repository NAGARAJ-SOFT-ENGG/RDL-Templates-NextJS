import React, { useState, useRef, useEffect } from 'react';

const ResizableTextBox = ({ text, numberOfLines, fontWeight }) => {
  const [fontSize, setFontSize] = useState(9); // Initial font size
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const adjustFontSize = () => {
      if (boxRef.current && textRef.current) {
        let newFontSize = fontSize;
        textRef.current.style.fontSize = `${newFontSize}px`;

        const lineHeight = parseFloat(getComputedStyle(textRef.current).lineHeight) || newFontSize;
        const boxHeight = numberOfLines * lineHeight;

        boxRef.current.style.height = `${boxHeight}pt`;

        // Reduce font size until the text fits within the box
        while (
          (textRef.current.scrollWidth > boxRef.current.offsetWidth ||
            textRef.current.scrollHeight > boxHeight) &&
          newFontSize > 0
        ) {
          newFontSize -= 1;
          textRef.current.style.fontSize = `${newFontSize}px`;
        }

        setFontSize(newFontSize);
      }
    };

    adjustFontSize();
  }, [text, fontSize, numberOfLines]);

  const boxStyle = {
    width: '100%',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    textAlign: 'start',
  };

  const textStyle = {
    fontSize: `${fontSize}px !important`,
    lineHeight: '1.2',
    textWrap: 'wrap',
    fontWeight: fontWeight ? fontWeight : "normal"
  };

  return (
    <div style={boxStyle} ref={boxRef}>
      <span ref={textRef} style={textStyle}>
        {text}
      </span>
    </div>
  );
};

export default ResizableTextBox;

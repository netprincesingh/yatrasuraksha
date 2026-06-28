
import React from 'react';
import { SvgXml } from 'react-native-svg';

const Icon = ({ xml, width = 24, height = 24, color }) => { // Remove default color here
  
  // Conditionally create the XML string.
  // If a color is provided, replace the fill/stroke.
  // Otherwise, use the original SVG XML.
  const finalXml = color 
    ? xml.replace(/fill="[^"]*"/g, `fill="${color}"`).replace(/stroke="[^"]*"/g, `stroke="${color}"`)
    : xml;

  return <SvgXml xml={finalXml} width={width} height={height} />;
};

export default Icon;
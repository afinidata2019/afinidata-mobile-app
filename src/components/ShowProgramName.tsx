import React from 'react';
import AfiniText from './library/AfiniText';

interface Props {
  name: string;
}

const ShowProgramName = ({ name }: Props) => {
  return <AfiniText style={{ textAlign: 'center', paddingTop: 10 }}>{name}</AfiniText>;
};

export default ShowProgramName;

import React from 'react';
import {Composition} from 'remotion';
import {LucasFilm} from './revisao';
export const Root=()=> <Composition id="LucasCompleto" component={LucasFilm} width={1280} height={720} fps={30} durationInFrames={12816} defaultProps={{usarPistasSeparadas:false}}/>;


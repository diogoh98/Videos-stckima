import React from 'react';
import {AbsoluteFill, Composition, interpolate, registerRoot, useCurrentFrame} from 'remotion';

const Teste = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor:'#12233c', alignItems:'center', justifyContent:'center', color:'white', fontFamily:'sans-serif'}}>
    <div style={{fontSize:48}}>Teste Remotion Cloud</div>
    <div style={{position:'absolute', top:240, left:interpolate(frame,[0,149],[40,500]), width:90, height:90, borderRadius:45, backgroundColor:'#ffb347'}} />
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="TesteCloud" component={Teste} width={640} height={360} fps={30} durationInFrames={150} />);

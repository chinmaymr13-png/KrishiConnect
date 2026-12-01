import React, { useEffect, useMemo, useState } from 'react';
import { PageIntro } from '../components/Shared';
import { soilLibrary } from '../data.js';

function SoilLibrary(){return <><PageIntro kicker="KNOW YOUR LAND" title="Soil library" desc="A quick introduction to common soil groups represented in KrishiConnect. Actual soil properties vary by field and location."/><div className="soil-library-grid">{soilLibrary.map((s,i)=><article className="soil-type-card" key={s.name}><img className={`soil-illustration soil-${i}`} src={s.image} alt={s.name} /><div><span className="eyebrow">SOIL GUIDE</span><h3>{s.name}</h3><span className="status-pill">{s.texture}</span><p><b>Water:</b> {s.water}</p><p><b>Crop examples:</b> {s.crops}</p></div></article>)}</div><div className="notice-card">Soil group names alone are not enough to recommend a crop. Use a field-specific soil test, local rainfall and irrigation details.</div></>}

export default SoilLibrary;

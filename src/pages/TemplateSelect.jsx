import React from "react";
import { useNavigate } from "react-router-dom";

export default function TemplateSelect() {
  const navigate = useNavigate();

  const choose = (t) => {
    localStorage.setItem("selectedTemplate", t);
    navigate("/create");
  };

  return (
    <div>
      <h2>Choose a template</h2>
      <div style={{display:"flex",gap:12,marginTop:12}}>
        <div className="card" style={{flex:1}}>
          <h3>Classic</h3>
          <p className="small">Banner top, description, speakers listed below.</p>
          <button onClick={()=>choose("classic")}>Select Classic</button>
        </div>

        <div className="card" style={{flex:1}}>
          <h3>Modern</h3>
          <p className="small">Large hero and side content for a modern look.</p>
          <button onClick={()=>choose("modern")}>Select Modern</button>
        </div>
      </div>
    </div>
  );
}

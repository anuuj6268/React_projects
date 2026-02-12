import React from 'react'
import { Bookmark } from 'lucide-react';

const Cards = (props) => {
  return (
          <div className="card">
            <div className="top">
              <img src = {props.logo} alt=""/>
              <button>Save <Bookmark size={14} color="#bababa"/> </button>
            </div>
            <div className="middle">
              <h3>{props.company} <span>{props.date}</span></h3>
              <h2>{props.designation}</h2>
              <div className="tab">
                <h3>{props.tab1}</h3>
                <h3>{props.tab2}</h3>
              </div>
            </div>
            <div className="bottom">
                <div>
                  <h3>{props.salary}</h3>
                <h4>{props.location}</h4>
              </div>
        <div>
          <button>
            Apply now
          </button>
        </div>
          </div>
        </div>

  );
}

export default Cards
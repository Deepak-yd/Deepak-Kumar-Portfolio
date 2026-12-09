import { useEffect, useRef } from 'react';
import { Cloud, Code2 } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles/WhatIDo.css';

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    if (ScrollTrigger.isTouch || window.matchMedia('(hover: none)').matches) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove('what-noTouch');
          const listener = () => handleClick(container);
          container.addEventListener('click', listener);
          cleanups.push(() => container.removeEventListener('click', listener));
        }
      });
    }
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="whatIDO" id="what-i-do">
      <div className="what-box flex-col items-start lg:items-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[#c2a4ff]">
          02 / Engineering Pillars
        </p>
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in liquid-glass rounded-2xl">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          <div className="what-content what-noTouch" ref={(el) => setRef(el, 0)}>
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <div className="flex items-center gap-2.5">
                <Code2 className="h-5 w-5 text-[#c2a4ff]" />
                <h3>FULL-STACK</h3>
              </div>
              <h4>Java, Spring Boot &amp; React.js</h4>
              <p>
                Building scalable applications with Spring Boot REST APIs, Spring Security, JWT
                authentication, React.js interfaces, and PostgreSQL databases.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Java</div>
                <div className="what-tags">Spring Boot</div>
                <div className="what-tags">Spring Security</div>
                <div className="what-tags">JWT Auth</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">React.js</div>
                <div className="what-tags">Tailwind CSS</div>
                <div className="what-tags">PostgreSQL</div>
                <div className="what-tags">MySQL</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          <div className="what-content what-noTouch" ref={(el) => setRef(el, 1)}>
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <div className="flex items-center gap-2.5">
                <Cloud className="h-5 w-5 text-[#c2a4ff]" />
                <h3>CLOUD &amp; AI</h3>
              </div>
              <h4>Backend Systems, Cloud &amp; AI/ML</h4>
              <p>
                Applying Data Structures, Algorithms, DBMS, OS, and Computer Networks alongside
                AWS, Docker, Linux, and Python AI-powered architectures.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">C / C++</div>
                <div className="what-tags">AWS</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">Linux</div>
                <div className="what-tags">AI &amp; ML</div>
                <div className="what-tags">Git / GitHub</div>
                <div className="what-tags">Maven / Postman</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle('what-content-active');
  container.classList.remove('what-sibling');
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);
    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove('what-content-active');
        sibling.classList.toggle('what-sibling');
      }
    });
  }
}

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
        <div className="what-box-in rounded-2xl bg-[#120d16]/75 backdrop-blur-xl shadow-[0_24px_70px_-24px_rgba(127,64,255,0.3)]">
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
                <h3>DEVELOP</h3>
              </div>
              <h4>Full-Stack Engineering</h4>
              <p>
                Building secure, production-ready web platforms with role-based auth, real-time
                APIs, and responsive interfaces across Java, Spring Boot, React, and Next.js.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Java 17</div>
                <div className="what-tags">Spring Boot 3</div>
                <div className="what-tags">React.js</div>
                <div className="what-tags">Next.js</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">PostgreSQL</div>
                <div className="what-tags">MongoDB</div>
                <div className="what-tags">MySQL</div>
                <div className="what-tags">Tailwind CSS</div>
                <div className="what-tags">JWT / Security</div>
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
              <h4>Cloud, Security &amp; Intelligent Systems</h4>
              <p>
                Designing cloud architectures (AWS CLF-C02 981/1000 &amp; Azure Policy), multi-modal
                AI verification pipelines, cybersecurity practices, and IoT solutions.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">AWS (981/1000)</div>
                <div className="what-tags">Microsoft Azure</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">Kubernetes</div>
                <div className="what-tags">Terraform</div>
                <div className="what-tags">Python</div>
                <div className="what-tags">AI / ML</div>
                <div className="what-tags">Cybersecurity</div>
                <div className="what-tags">Power BI</div>
                <div className="what-tags">IoT / Arduino</div>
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

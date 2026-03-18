import React, { useState } from 'react';
import { Terminal, Cpu, MapPin, Gauge, ArrowLeft, ArrowRight } from 'lucide-react';
import './Home.css';

const Blog = () => {

  const [activeLogId, setActiveLogId] = useState(null);

  const logs = [
    {
      id: 1,
      version: "FIRMWARE PATCH 3.1.4",
      date: "MAR 10, 2026",
      title: "CUAV NEO 3 PRO GPS LOCK & HIGH WIND SHEAR OVERRIDE",
      icon: <MapPin color="var(--accent-color)" size={24} />,
      snippet: "Standard GPS holds were drifting in coastal crosswinds. We successfully suppressed the drift to under 5cm by relying entirely on the CUAV NEO 3 Pro's real-time kinematic data.",
      content: `At 80 meters of vertical altitude, executing a perfect spray pattern is entirely dependent on vehicle stability. During our latest coastal tests evaluating the Tarot 650 custom hexacopter frame with a full 20kg paint tube tether, we introduced sudden 12m/s crosswinds.

The initial telemetry was alarming. The standard GPS hold running on the Holybro Pixhawk 6X was drifting by up to 40cm. When precision painting requires a mechanically locked distance of 2.5 meters from a glass-and-steel facade, a 40cm sway means uneven paint application or, worse, a catastrophic rotor strike against the structure.

To counter this, we activated pure RTK (Real-Time Kinematic) mode on the CUAV NEO 3 Pro GPS module and aggressively increased the polling rate. We bypassed standard barometric altitude holds and fed the RTK data directly to the Pixhawk's core flight loops.

The result was an immediate, brutal mechanical stabilization. Our TOBITEK BLDC 5008-340KV motors spiked to 80% throttle on the windward side to fight the gust. Fortunately, we had overspecced the propulsion system: the TOBITEK 40A ESCs handled the 30-amp burst draw flawlessly across all 6 arms without exceeding 65°C. The drone's drift was suppressed to under 5cm, effectively rendering the wind shear irrelevant to the paint application layer. Scaffolding crews would have been grounded for the day; our drone painted the wall perfectly.`
    },
    {
      id: 2,
      version: "SYSTEM INTEGRATION v2.9",
      date: "FEB 22, 2026",
      title: "DISTANCE SENSOR ARRAY VIA ARDUINO NANO",
      icon: <Terminal color="var(--accent-color)" size={24} />,
      content: `A core component of our autonomous painting system is the continuous facade-tracking. We must map the exact curvature of the building in real-time. To do this, we deployed 5 independent SHARP GP2Y0A710K0F analog distance sensors arrayed across the forward chassis.

Initially, we piped these 5 analog returns through a standalone ADC directly over I2C into our companion computer, the NVIDIA Jetson Orin Nano. However, the immense computational load of the Jetson's neural networks (which calculate fluid dynamics and control the Skydroid FPV feed) was causing polling delays on the I2C bus. A 50-millisecond delay in sensor parsing at 10 meters per second means the drone travels half a meter blind. 

To create a hard real-time hardware interrupt, we updated the architecture to route the 5 analog inputs through an Arduino Nano (ATmega328P). The Arduino now operates as a dedicated, low-level ADC coprocessor. It does absolutely nothing but sample the 5 sensors at thousands of times per second, filter the analog noise spikes via a Kalman filter, and format a perfectly smoothed spatial data string over a high-speed serial UART link to the Jetson.

Result: Zero lag collision avoidance. The Jetson now receives pristine, pre-computed millimeter-accurate distance vectors with sub-millisecond latency. The aircraft can now surf the exact contours of complex architectural columns without ever touching them.`,
      snippet: "Wiring 5 independent SHARP distance sensors into the companion computer was causing input saturation. We updated the architecture to use an Arduino Nano as an ADC coprocessor."
    },
    {
      id: 3,
      version: "HARDWARE REVISION 4",
      date: "JAN 05, 2026",
      title: "AUXILIARY POWER AND JETSON ORIN UPS",
      icon: <Cpu color="var(--accent-color)" size={24} />,
      content: `As we increased the flight envelope to scale 40-story commercial structures, we noticed a critical vulnerability in the power distribution board.

The primary dual GenX 22.2V 6S 10000mAh packs are absolute monsters, easily sustaining the 6 TOBITEK motors and the physical weight of dragging 80 meters of high-pressure paint tether straight up into the sky. However, during an aggressive "return to home" ascent, all 6 motors pulled maximum amps simultaneously. The localized voltage sag on the 5V rail caused the NVIDIA Jetson Orin Nano to reboot mid-air.

The Jetson is an incredibly power-hungry neural computer, especially when processing 4K FPV from the Skydroid T12 receiver and actively calculating paint distribution metrics. Having the brain of the drone reboot while hovering near a building is unacceptable.

We resolved this by physically isolating the compute power grid from the propulsion grid. We installed a dedicated UPS (Uninterruptable Power Supply) module specifically for the Jetson. Behind it, we strapped a lightweight Xiaomi 10000mAh Power Bank to the Tarot 650 frame using non-slip structural straps. 

Now, the flight controller and the companion computer do not share power with the motors. Even if the main 6S batteries are completely drained or suffer massive voltage spikes, the computing systems and telemetry feeds remain online and unbothered, allowing for a perfectly graceful emergency descent.`,
      snippet: "During aggressive ascents, massive amp draws caused the companion computer to reboot. We resolved this by physically isolating the compute power grid via a Xiaomi power bank UPS."
    },
    {
      id: 4,
      version: "PERFORMANCE BENCHMARK",
      date: "DEC 14, 2025",
      title: "STRESS TESTING TITANIUM NOZZLE PAYLOAD",
      icon: <Gauge color="var(--accent-color)" size={24} />,
      content: `The core of the UTSEDHA painting platform is the ground-based 4500 PSI industrial pump, which forces heavy epoxy, acrylic, or silicone through our tether straight up to the drone.

The pump acts flawlessly at ground level, but the immense kinetic pressure passing through the hose up to the drone's gimbal mount was creating brutal tortional forces. The spray wand acts like a lever, and whenever the spray engaged, the recoil was severely shaking the Skydroid FPV camera and corrupting the visual feed—a phenomenon payload operators call 'jello'.

Standard carbon fiber or PLA plastic mounts were too rigid and snapped under the violent pressure pulses. To solve this, our fabrication division swapped the standard mounts for custom-modeled brackets 3D printed completely out of ELEGOO PETG PRO (grey filament) at 100% infill. 

PETG possesses unique elastomeric properties ideal for industrial shock absorption while maintaining high tensile strength. This material effortlessly dampens the micro-vibrations of the fluid dynamics. 

Following the hardware swap, field reports indicated complete stability. The Skydroid FPV feed on the LG 24-inch ground monitor remains perfectly stable even while the titanium airless tip is blasting 4500 PSI of heavy primer onto the steel superstructure.`,
      snippet: "4500 PSI pump recoil was corrupting the camera feed with vibrations. We swapped the rigid carbon mounts for custom 100% infill ELEGOO PETG PRO 3D printed brackets."
    }
  ];

  const activeLog = logs.find(l => l.id === activeLogId);

  return (
    <div className="page-container" style={{ minHeight: '100vh', paddingTop: '100px', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      {/* Header section is hidden when reading a full post to give it more screen space */}
      {!activeLog && (
        <div className="section-padding" style={{ paddingBottom: '60px', textAlign: 'center' }}>
          <h1 className="page-title" style={{ fontFamily: 'var(--font-display)', letterSpacing: '4px', fontSize: 'clamp(2rem, 8vw, 3rem)', color: 'var(--accent-color)', textTransform: 'uppercase' }}>// FLIGHT SYSTEM LOGS</h1>
          <p className="page-subtitle" style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'var(--font-primary)' }}>
             Raw developer notes, flight test telemetry, and hardware integration patches direct from the Utsedha engineering team.
          </p>
          <div style={{ height: '2px', width: '100px', backgroundColor: 'var(--accent-color)', margin: '30px auto' }}></div>
        </div>
      )}

      {activeLog ? (
        
        /* ========================================= */
        /* FULL ARTICLE VIEW (HUD STYLED)            */
        /* ========================================= */
        <div style={{ padding: '40px 5%', paddingBottom: '100px', animation: 'fadeIn 0.5s ease' }}>
           <button 
             onClick={() => setActiveLogId(null)}
             style={{ background: 'transparent', border: 'none', color: 'var(--accent-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontFamily: 'var(--font-display)', fontSize: '1rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '40px' }}
           >
              <ArrowLeft size={16} className="mr-2" /> RETURN TO LOG INDEX
           </button>

           <div style={{ padding: '0', border: '1px solid var(--border-color)', borderTop: '4px solid var(--accent-color)' }}>
              <div style={{ padding: '40px', background: 'rgba(91, 136, 178, 0.05)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'flex-start', gap: '30px' }}>
                 <div style={{ padding: '20px', background: 'rgba(91, 136, 178, 0.1)', borderRadius: '0px', border: '1px solid var(--accent-color)' }}>
                    {activeLog.icon}
                 </div>
                 <div>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '10px', fontFamily: 'var(--font-display)', color: 'var(--accent-color)' }}>
                       <span style={{ fontSize: '1.2rem', letterSpacing: '3px', fontWeight: 700 }}>[{activeLog.date}]</span>
                       <span style={{ fontSize: '0.9rem', letterSpacing: '2px', color: 'var(--text-secondary)' }}>// {activeLog.version}</span>
                    </div>
                    <h1 style={{ fontSize: 'clamp(1.8rem, 6vw, 3rem)', fontFamily: 'var(--font-display)', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '2px', margin: 0 }}>
                       {activeLog.title}
                    </h1>
                 </div>
              </div>

              <div className="article-body" style={{ padding: '80px 10%', position: 'relative' }}>
                 <div style={{ position: 'absolute', top: 0, left: 0, width: '60px', height: '60px', borderTop: '2px solid rgba(251, 249, 228, 0.1)', borderLeft: '2px solid rgba(251, 249, 228, 0.1)' }}></div>
                 
                 <p style={{ lineHeight: '2.2', color: 'var(--text-primary)', fontSize: '1.25rem', fontFamily: 'var(--font-primary)', whiteSpace: 'pre-line', position: 'relative', zIndex: 1, letterSpacing: '0.5px' }}>
                    {activeLog.content}
                 </p>
                 
                 <div style={{ position: 'absolute', bottom: 0, right: 0, width: '60px', height: '60px', borderBottom: '2px solid rgba(251, 249, 228, 0.1)', borderRight: '2px solid rgba(251, 249, 228, 0.1)' }}></div>
              </div>

              <div style={{ padding: '20px 10%', borderTop: '1px solid var(--border-color)', background: '#050a12', color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '2px' }}>
                 END OF TRANSMISSION // LOG {activeLog.id}
              </div>
           </div>
        </div>

      ) : (

        /* ========================================= */
        /* TIMELINE INDEX VIEW (HUD STYLED)          */
        /* ========================================= */
        <div className="section-padding" style={{ paddingTop: '20px', paddingBottom: '100px', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ position: 'relative', borderLeft: '2px dashed rgba(91, 136, 178, 0.4)', paddingLeft: '50px', marginLeft: '20px' }}>
            
            {logs.map((log) => (
              <div key={log.id} style={{ marginBottom: '80px', position: 'relative' }}>
                
                {/* HUD Timeline Node */}
                <div style={{ position: 'absolute', left: '-57px', top: '5px', width: '12px', height: '12px', background: 'var(--accent-color)', boxShadow: '0 0 15px var(--accent-color)' }}></div>
                <div style={{ position: 'absolute', left: '-63px', top: '-1px', width: '24px', height: '24px', border: '1px solid var(--accent-color)', opacity: 0.5 }}></div>
                
                {/* Date & Version Tag */}
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '20px', fontFamily: 'var(--font-display)', color: 'var(--accent-color)' }}>
                   <span style={{ fontSize: '1.2rem', letterSpacing: '3px', fontWeight: 700 }}>[{log.date}]</span>
                   <span style={{ fontSize: '0.9rem', letterSpacing: '2px', color: 'var(--text-secondary)' }}>// {log.version}</span>
                </div>

                {/* Console Box Snippet */}
                <div className="glass-panel" style={{ padding: '0', border: '1px solid var(--border-color)', borderTop: '2px solid var(--accent-color)' }}>
                   <div style={{ padding: '20px 30px', background: 'rgba(91, 136, 178, 0.1)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      {log.icon}
                      <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '2px', margin: 0 }}>
                         {log.title}
                      </h2>
                   </div>
                   <div style={{ padding: '30px', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 0, left: 0, width: '40px', height: '40px', borderTop: '2px solid rgba(251, 249, 228, 0.1)', borderLeft: '2px solid rgba(251, 249, 228, 0.1)' }}></div>
                      
                      <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', fontSize: '1.1rem', fontFamily: 'var(--font-primary)' }}>
                         {log.snippet}
                      </p>

                      <button 
                         className="group"
                         onClick={() => setActiveLogId(log.id)}
                         style={{ marginTop: '30px', background: 'transparent', border: '1px solid var(--accent-color)', color: 'var(--accent-color)', padding: '10px 20px', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.3s' }}
                         onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.color = 'var(--bg-color)'; }}
                         onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent-color)'; }}
                      >
                         READ TRANSMISSION <ArrowRight size={16} />
                      </button>
                      
                      <div style={{ position: 'absolute', bottom: 0, right: 0, width: '40px', height: '40px', borderBottom: '2px solid rgba(251, 249, 228, 0.1)', borderRight: '2px solid rgba(251, 249, 228, 0.1)' }}></div>
                   </div>
                </div>

              </div>
            ))}

          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;

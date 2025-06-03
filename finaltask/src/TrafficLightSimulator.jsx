import React from "react";

const LIGHTS = ["red", "yellow", "green"];

export default function TrafficLightSimulator() {
    return (
        <div className="traffic-light-container">
            <div className="traffic-light-casing">
                {LIGHTS.map((color) => (
                    <div key={color} className={`light ${color}`}></div>
                ))}
            </div>

            <style>{`
                .traffic-light-container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    background: #222;
                }
                .traffic-light-casing {
                    background: #333;
                    border-radius: 30px;
                    padding: 30px 20px;
                    box-shadow: 0 0 20px #111;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    width: 100px;
                }
                .light {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: #222;
                    box-shadow: 0 0 10px #111 inset;
                    margin: 0 auto;
                    border: 4px solid #111;
                }
                .light.red { background: #3a1818; }
                .light.yellow { background: #3a3918; }
                .light.green { background: #183a18; }
            `}</style>
        </div>
    );
}

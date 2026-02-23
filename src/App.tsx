import { useState, useEffect } from 'react'
import './App.css'

type KittyState = "VIBING" | "DYING" | "BEING_PET" | "DEAD";

function App() {
    
    const [kittyState, setKittyState] = useState<KittyState>("VIBING");

    useEffect(() => {
        if (kittyState === "BEING_PET") {
            const pettingTimeout = setTimeout(() =>{
                setKittyState("VIBING");
            }, 5000);

            return () => clearTimeout(pettingTimeout);
        }

        if (kittyState === "VIBING") {
            const vibingInterval = setInterval(() => {
                setKittyState("DYING");
            }, randomTimerBetweenFifteenAndThirtyMinutes());

            return () => clearInterval(vibingInterval);
        }

        if (kittyState === "DYING") {
            const dyingInterval = setInterval(() => {
                setKittyState("DEAD");
            }, timerFor15Minutes());

            return () => clearInterval(dyingInterval);
        }
    }, [kittyState]);

  return (
    <>
        <div className="header-text-3">PET THE KITTY.. OR ELSE!</div>
        <div className="game-area">
            <div className="kitty-stage" onClick={() => setKittyState("BEING_PET")}>
                <div className="kitty-overlay">
                    <KittySprite kittyState={kittyState} />
                </div>
            </div>
            {kittyState === "BEING_PET" && (
                <div className="petting-overlay">
                    <PettingKitty />
                </div>
            )}
            <div className="status-bar">
                <span className="copy-text-2">Status:</span>
                <span className={`copy-text-2 status-${kittyState.toLowerCase().replace('_', '-')}`}>
                    {kittyState === "VIBING" && "Happy ~"}
                    {kittyState === "BEING_PET" && "Purring !!"}
                    {kittyState === "DYING" && "Needs attention !"}
                    {kittyState === "DEAD" && "..."}
                </span>
            </div>
        </div>
        <div className="cta-section">
            <button disabled={kittyState === "DEAD"} className="header-text-1" onClick={() => setKittyState("BEING_PET")}>Pet The Kitty</button>
        </div>
    </>
  )
}

function randomTimerBetweenFifteenAndThirtyMinutes(): number {
    return 60_000;
    const oneSecond = 1_000;
    const oneMinute = 60 * oneSecond;

    return (Math.floor(Math.random() * 30) + 30) * oneMinute;
}

function timerFor15Minutes(): number {
    return 60_000;
    return (1_000 * 60) * 15;
}

function VibingKitty() {
    return <img src="/vibing_kitty_v2.gif" />;
}

function PettingKitty() {
    return <img src={`/petting_kitty_v2.gif?t=${Date.now()}`} />;
}

function DyingKitty() {
    return <img src="/dying_kitty_v2.gif" />;
}

function DeadKitty() {
    return <img src="/dead_kitty_v2.gif" />;
}

function KittySprite(props: any){
    switch(props.kittyState) {
        case "VIBING":
            return <VibingKitty />;
        case "BEING_PET":
            return <VibingKitty />;
        case "DYING":
            return <DyingKitty />;
        case "DEAD":
            return <DeadKitty />;
    }
}
export default App

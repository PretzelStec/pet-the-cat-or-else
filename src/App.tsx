import { useState, useEffect } from 'react'
import './App.css'

type KittyState = "VIBING" | "DYING" | "BEING_PET" | "DEAD";

function App() {
    
    const [kittyState, setKittyState] = useState<KittyState>("VIBING");

    useEffect(() => {
        if (kittyState === "BEING_PET") {
            const pettingTimeout = setTimeout(() =>{
                setKittyState("VIBING");
            }, 3500);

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

        {getKittySprite(kittyState)}

        <div className="cta-section">
            <button disabled={kittyState === "DEAD"} className="header-text-1" onClick={() => setKittyState("BEING_PET")}>Pet The Kitty</button>
        </div>
    </>
  )
}

function randomTimerBetweenFifteenAndThirtyMinutes(): number {
    const oneSecond = 1_000;
    const oneMinute = 60 * oneSecond;

    return (Math.floor(Math.random() * 30) + 30) * oneMinute;
}

function timerFor15Minutes(): number {
    return (1_000 * 60) * 15;
}

function VibingKitty() {
    return <img src="/vibing_kitty.gif" width="800px" height="800px"/>;
}

function PettingKitty() {
    return <img src={`/petting_kitty.gif?t=${Date.now()}`} width="800px" height="800px"/>;
}

function DyingKitty() {
    return <img src="/dying_kitty.gif" width="800px" height="800px"/>;
}

function DeadKitty() {
    return <img src="/dead_kitty.gif" width="800px" height="800px"/>;
}

function getKittySprite(kittyState: KittyState){
    switch(kittyState) {
        case "VIBING":
            return <VibingKitty />;
        case "BEING_PET":
            return <PettingKitty key={Date.now()} />;
        case "DYING":
            return <DyingKitty />;
        case "DEAD":
            return <DeadKitty />;
    }
}

export default App

import { ReactNode, useEffect, useRef, useState } from 'react';
import { DoomsdayBreakdown, KEY_CENTURIES } from '../Helpers/Doomsday';
import './KeyCenturies.scss';

interface KeyCenturiesProps {
    /** Text that opens the explanation */
    children: ReactNode;
    breakdown: DoomsdayBreakdown;
}

/** Underlined term that explains the four centuries worth remembering, on hover, tap or key press */
function KeyCenturies({ children, breakdown }: KeyCenturiesProps) {
    const { century, centuryReference } = breakdown;
    const [isHovered, setIsHovered] = useState(false);
    const [isPinned, setIsPinned] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const isOpen = isHovered || isPinned;

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const close = () => {
            setIsHovered(false);
            setIsPinned(false);
        };
        const onPointerDown = (event: Event) => {
            if (!containerRef.current?.contains(event.target as Node)) {
                close();
            }
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                close();
            }
        };

        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [isOpen]);

    return (
        <div
            className="key-centuries"
            ref={containerRef}
            // A tap also sends these events, but it should only toggle the explanation
            onPointerEnter={(event) => event.pointerType === 'mouse' && setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
        >
            <button
                type="button"
                className="term"
                aria-expanded={isOpen}
                aria-controls="key-centuries"
                onClick={() => setIsPinned(!isPinned)}
            >
                {children}
            </button>
            {isOpen && (
                <div id="key-centuries" className="explanation">
                    <p className="title">Key centuries to remember</p>
                    <dl>
                        {KEY_CENTURIES.map((keyCentury) => (
                            <div key={keyCentury.century} className={keyCentury.century === centuryReference ? 'current' : ''}>
                                <dt>{keyCentury.century}s</dt>
                                <dd>{keyCentury.offset}</dd>
                            </div>
                        ))}
                    </dl>
                    <p>
                        The numbers repeat every 400 years
                        {century !== centuryReference && (
                            <>: <span className="equation">{century} + {centuryReference - century} = {centuryReference}</span></>
                        )}.
                    </p>
                </div>
            )}
        </div>
    );
}

export default KeyCenturies;

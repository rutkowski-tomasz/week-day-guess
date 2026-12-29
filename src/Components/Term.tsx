import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Term.scss';

// Pixels between the term and its explanation, and between the explanation and the edge of the window
const GAP = 6;
const MARGIN = 12;

interface TermProps {
    id: string;
    /** Heading of the explanation */
    title: string;
    explanation: ReactNode;
    /** Text that opens the explanation */
    children: ReactNode;
}

const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(value, max));

/** Underlined text that opens an explanation on hover, tap or key press */
function Term({ id, title, explanation, children }: TermProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isPinned, setIsPinned] = useState(false);
    const [position, setPosition] = useState({ left: 0, top: 0 });
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const explanationRef = useRef<HTMLDivElement>(null);
    const isOpen = isHovered || isPinned;

    const close = () => {
        setIsHovered(false);
        setIsPinned(false);
    };

    // Lined up with the text around the term, and above the term when there is no room below
    useLayoutEffect(() => {
        const box = explanationRef.current;
        const text = containerRef.current?.parentElement;
        if (!isOpen || !buttonRef.current || !text || !box?.offsetParent) {
            return;
        }

        const term = buttonRef.current.getBoundingClientRect();
        const column = box.offsetParent.getBoundingClientRect();
        const below = term.bottom + GAP;
        const above = term.top - GAP - box.offsetHeight;
        const isAbove = below + box.offsetHeight + MARGIN > window.innerHeight && above >= MARGIN;

        setPosition({
            left: clamp(
                Math.max(text.getBoundingClientRect().left, term.right - box.offsetWidth) - column.left,
                0,
                column.width - box.offsetWidth,
            ),
            top: (isAbove ? above : below) - column.top,
        });
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const { innerWidth } = window;
        const isOutside = (event: Event) => !containerRef.current?.contains(event.target as Node);
        const onLeave = (event: Event) => isOutside(event) && close();
        // Only one explanation at a time, also when this one was pinned by a click
        const onPointerOver = (event: Event) => isOutside(event) && (event.target as Element).closest('.term') && close();
        const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && close();
        // The text wraps differently, so the position is no longer correct
        const onResize = () => window.innerWidth !== innerWidth && close();

        document.addEventListener('pointerdown', onLeave);
        document.addEventListener('focusin', onLeave);
        document.addEventListener('pointerover', onPointerOver);
        document.addEventListener('keydown', onKeyDown);
        window.addEventListener('resize', onResize);
        return () => {
            document.removeEventListener('pointerdown', onLeave);
            document.removeEventListener('focusin', onLeave);
            document.removeEventListener('pointerover', onPointerOver);
            document.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('resize', onResize);
        };
    }, [isOpen]);

    return (
        <div
            className="term-container"
            ref={containerRef}
            // A tap also sends these events, but it should only toggle the explanation
            onPointerEnter={(event) => event.pointerType === 'mouse' && setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
        >
            <button
                type="button"
                className="term"
                ref={buttonRef}
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => (isPinned ? close() : setIsPinned(true))}
            >
                {children}
            </button>
            {isOpen && (
                <div id={id} className="explanation" ref={explanationRef} style={position}>
                    <p className="title">{title}</p>
                    {explanation}
                </div>
            )}
        </div>
    );
}

export default Term;

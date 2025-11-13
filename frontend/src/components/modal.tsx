
interface ModalProps {
    children: React.ReactNode;
    isOpen?: boolean;
    setIsOpen?: (isOpen: boolean) => void;
}

export function Modal({
    children,
    isOpen = false,
    setIsOpen = () => {},
}: ModalProps) {

    return (
        <div
            onClick={() => {
                setIsOpen(false)
            }}
            style={{display: isOpen ? 'flex' : 'none', position: 'fixed', left: 0, top: 0, background: 'rgba(0,0,0,0.3)', width: '100vw', height: '100vh', justifyItems: 'center', alignItems: 'center'}}
        >
            <div onClick={e => {e.stopPropagation()}} style={{width: '400px', minHeight: '200px', background: 'white', borderRadius: '8px', padding: '20px', marginLeft: '50%', transform: 'translateX(-50%)'}}>
                {children}
            </div>
        </div>
    )
}
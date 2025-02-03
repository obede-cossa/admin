import { createPortal } from "react-dom";

const BodyPortal = ({ children }: { children: React.ReactNode }) => {
    return createPortal(children, document.body);
  };

export default BodyPortal;
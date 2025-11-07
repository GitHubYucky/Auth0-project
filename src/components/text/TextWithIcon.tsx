import React from "react";

interface IProps {
  icon: React.ReactNode;
  text: string;
}
const TextWithIcon = ({ icon, text }: IProps) => {
  return (
    <div>
      <span style={{ paddingRight: "10px" }}>{icon}</span>
      <span>{text}</span>
    </div>
  );
};

export default TextWithIcon;

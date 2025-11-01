import styles from "./Button.module.css";

function Button ({icon, text, isOutline}) {
    return (
        <button className = { isOutline ? styles.outline_btn : styles.primary_btn } > {icon} {text}</button>
    );
}

export default Button;
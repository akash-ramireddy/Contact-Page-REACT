import Button from "../Button/Button";
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import styles from "./Contact.module.css";
import { useState } from "react";

function ContactForm(){
    let [formData, setFormData] = useState({
        name:"",
        email:"",
        text:""
    });
    function handleInputChange(event){
        event.preventDefault();
        setFormData((prevData)=>({
            ...prevData,
            [event.target.name]:event.target.value
        }));
    }
    function handleFormSubmit(event){
        event.preventDefault();
        console.log(formData.name,formData.email,formData.text);
    }   
    return (
        <section className={styles.container}>
            <div className={styles.contact_form}>
                <div className={styles.top_btn}>
                    <Button
                        text="VIA SUPPORT CHAT"
                        icon={<MdMessage fontSize="24px" />}
                    />
                    <Button text="VIA CALL" icon={<FaPhoneAlt fontSize="24px" />} />
                </div>
                <Button
                    isOutline={true}
                    text="VIA EMAIL FORM"
                    icon={<HiMail fontSize="24px" />}
                />
                <form onSubmit={handleFormSubmit}>
                    <div className={styles.form_control}>
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" value={formData.name || ""} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.form_control}>
                        <label htmlFor="email">Email</label>
                        <input type="text" name="email" value={formData.email || ""} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.form_control}>
                        <label htmlFor="text">Text</label>
                        <textarea name="text" rows="8" value={formData.text || ""} onChange={handleInputChange}/>
                    </div>
                    <div className={styles.submit_btn}>
                        <Button text="SUBMIT"/>
                    </div>
                </form>
            </div>
            <div>
                <img src="/images/Service.png"/>
            </div>
        </section>
    )
}

export default ContactForm;
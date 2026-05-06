function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();
    
    // Validate name
    if (name === '') {
        alert('Пожалуйста, введите ваше имя');
        form.name.focus();
        return false;
    }
    
    // Validate email
    if (email === '') {
        alert('Пожалуйста, введите ваш email');
        form.email.focus();
        return false;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Пожалуйста, введите корректный email адрес');
        form.email.focus();
        return false;
    }
    
    // Validate phone (if provided)
    if (phone !== '') {
        const phonePattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        if (!phonePattern.test(phone)) {
            alert('Пожалуйста, введите корректный номер телефона');
            form.phone.focus();
            return false;
        }
    }
    
    // Validate message
    if (message === '') {
        alert('Пожалуйста, введите ваше сообщение');
        form.message.focus();
        return false;
    }
    
    // If all validations pass
    alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
    form.reset();
}

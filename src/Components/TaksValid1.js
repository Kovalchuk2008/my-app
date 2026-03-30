import React from "react";

export function UserForm ()
{
      const [state, setState] = React.useState({ 
        name: '', 
        age: 0, 
        email: '',
        phone: '',
        nameValid: false, 
        ageValid: false,
        emailValid: false,
        phoneValid: false
      });
       
      function validateAge(age){
          return (age > 16 && age < 90);
      }

      function validateName(name){
          return name.length > 2;
      }

      function validateEmail(email){
          return test(email);
      }

      function validatePhone(phone){
          return test(phone);
      }

      function onAgeChange(e) {
          var val = e.target.value;
          var valid = validateAge(val);
          setState({...state, age: val, ageValid: valid});
      }

      function onNameChange(e) {
          var val = e.target.value;
          var valid = validateName(val);
          setState({...state, name: val, nameValid: valid});
      }

      function onEmailChange(e) {
          var val = e.target.value;
          var valid = validateEmail(val);
          setState({...state, email: val, emailValid: valid});
      }

      function onPhoneChange(e) {
          var val = e.target.value;
          var valid = validatePhone(val);
          setState({...state, phone: val, phoneValid: valid});
      }

      function handleSubmit(e) 
      {         
          if(
            state.nameValid &&
            state.ageValid &&
            state.emailValid &&
            state.phoneValid
          )
          {
              alert(`Имя: ${state.name} Возраст: ${state.age} Email: ${state.email} Телефон: ${state.phone}`);
          }
          else
          {
            e.preventDefault();
          }
      } 
      
      var agevalid = state.ageValid ? "valid" : "invalid";
      var namevalid = state.nameValid ? "valid" : "invalid";
      var emailvalid = state.emailValid ? "valid" : "invalid";
      var phonevalid = state.phoneValid ? "valid" : "invalid";

      return (            
          <form onSubmit={handleSubmit}>
              <p>
                  <label>Имя:</label><br />
                  <input type="text" value={state.name} onChange={onNameChange} />
                  <span className={namevalid}> Больше 3х символов</span>
              </p>

              <p>
                  <label>Возраст:</label><br />
                  <input type="number" value={state.age} onChange={onAgeChange} />
                  <span className={agevalid}> от 16 до 90</span>
              </p>

              <p>
                  <label>Email:</label><br />
                  <input type="text" value={state.email} onChange={onEmailChange} />
                  <span className={emailvalid}> Корректный email</span>
              </p>

              <p>
                  <label>Телефон:</label><br />
                  <input type="text" value={state.phone} onChange={onPhoneChange} />
                  <span className={phonevalid}>+380</span>
              </p>

              <input type="submit" value="Отправить" />
          </form>
      );
}
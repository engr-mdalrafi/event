     document.getElementById('btn-update')
            .addEventListener('click', function () {
                // console.log('btn-click');
                const pageTitleElement = document.getElementById('page-title');
                // console.log(pageTitleElement);
                pageTitleElement.innerText = 'Al Rifat And Al Rafi'
            })
// ------------------------------------------------------------------------
            // user Login
         document.getElementById('btn-login')
                .addEventListener('click', function () {
                 const userEvent = document.getElementById('user')
                userEvent.innerText = 'welcome user' 
             })

// ------------------------------------------------------------------------
            //  user enter his and her name
            document.getElementById('btn-update-name').addEventListener('click', function(){
                // console.log('btn-click');
                const intputText = document.getElementById('input-text')
                // console.log(intputText)
                const name = intputText.value;
                // console.log(name);
                const noName = document.getElementById('no-name');
                noName.innerText = name;               
            })
// ------------------------------------------------------------------------
                        //  user enter his and her name
      document.getElementById('btn-update-number').addEventListener('click', function(){
            // console.log('btn work');
            const inputNumber = document.getElementById('input-number');
                // console.log(inputNumber);
                const number = inputNumber.value;
                // console.log(number);
                const showNumber = document.getElementById('show-number');
                // console.log(showNumber);
                showNumber.innerText = number;            
        })            

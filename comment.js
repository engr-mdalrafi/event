 /* 
 document.getElementById('btn-post')
            .addEventListener('click', function () {
                // console.log('post');
                const commentArea = document.getElementById('comment-area');
                // console.log(commentArea);
                const newComment = commentArea.value;
                // console.log(newComment);
                const commentContainer = document.getElementById('comment-container')
                // console.log(commentContainer);

                // create paragraph 
                const commentElement = document.createElement('p');
                commentElement.classList.add('comment')
                commentElement.innerText = newComment;

                // append the new paragraph
                commentContainer.appendChild(commentElement)
                commentArea.value = ''; 
            })

            */
        
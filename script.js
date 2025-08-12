<script>

        let draggedItem = null
        const divs = document.querySelectorAll(".image")

        for (let i = 0; i < divs.length; i++) {

            // Assign event dragstart to all divs/image-divs
            divs[i].addEventListener("dragstart", (e) => {
                draggedItem = e.target
            })


            // Assign event dragover to all divs/image-divs
            divs[i].addEventListener("dragover", (e) => {
                e.preventDefault()
            })

            // Assign event drop to all divs/image-divs
            divs[i].addEventListener("drop", (e) => {
                if (draggedItem.id !== e.target.id) {
                    const imageForDraggedItem = draggedItem.style.backgroundImage
                    const imageForDroppedItem = e.target.style.backgroundImage

                    // Assign image from dragged item to dropped item
                    e.target.style.backgroundImage = imageForDraggedItem

                    // Assign image from dropped item to dragged item
                    draggedItem.style.backgroundImage = imageForDroppedItem
                }

            })
        }
    </script>
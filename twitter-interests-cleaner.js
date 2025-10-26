// For use on https://twitter.com/settings/your_twitter_data/twitter_interests
// Automatically unchecks all checked interest boxes with 10 second delay between clicks

function uncheckAllInterests() {
    let inputs = document.querySelectorAll('input[type="checkbox"]');
    let checkedBoxes = [];
    
    // Collect all checked boxes
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) {
            checkedBoxes.push(inputs[i]);
        }
    }
    
    console.log(`Found ${checkedBoxes.length} checked interests to uncheck`);
    
    // Click each checkbox with 10 second delay between clicks
    checkedBoxes.forEach((checkbox, index) => {
        setTimeout(() => {
            checkbox.click();
            console.log(`Unchecked interest #${index + 1}/${checkedBoxes.length}`);
        }, index * 10000);
    });
    
    const totalTime = (checkedBoxes.length * 10) / 60;
    console.log(`Will complete in approximately ${totalTime.toFixed(1)} minutes`);
}

// Run the function
uncheckAllInterests();

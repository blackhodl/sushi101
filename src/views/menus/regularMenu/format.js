const fs = require('fs');

// Read the JSON file
fs.readFile('RegularMenu.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }

    try {
        const menuItems = JSON.parse(data);
        const formattedMenu = {};

        menuItems.forEach(item => {
            const { category, title, price, description } = item;

            if (!formattedMenu[category]) {
                formattedMenu[category] = {
                    title: category,
                    description: '',
                    menuItems: []
                };
            }

            formattedMenu[category].menuItems.push({
                title,
                price,
                description
            });
        });

        const output = {
            heading: "Regular Menu",
            menu: formattedMenu
        };

        fs.writeFile('formatted_menu.json', JSON.stringify(output, null, 2), 'utf8', (err) => {
            if (err) {
                console.error('Error writing file:', err);
                return;
            }
            console.log('Formatted menu has been saved.');
        });
    } catch (err) {
        console.error('Error parsing JSON:', err);
    }
});

# ShareTicket Plugin for GLPI

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Description

ShareTicket is a simple GLPI plugin that adds a **"Share" button** on ticket pages. When clicked, it copies the direct ticket URL to your clipboard for easy sharing with colleagues or external stakeholders.

## Features

- 📋 **One-click copy**: Instantly copy the ticket URL to clipboard
- 🎨 **Modern UI**: Clean button design that integrates with GLPI's interface
- ✅ **Visual feedback**: Shows confirmation when link is copied
- 🌙 **Dark mode support**: Works with GLPI's dark theme
- 📱 **Responsive**: Adapts to different screen sizes

## Requirements

- GLPI >= 11.0.0
- GLPI < 11.0.99

## Installation

1. Download the latest release from the [releases page](https://github.com/mateusfelixdias/shareticket/releases)
2. Extract the archive to your GLPI's `plugins` directory
3. Navigate to **Setup > Plugins** in GLPI
4. Find "ShareTicket" and click **Install**
5. Click **Enable** to activate the plugin

### Manual Installation

```bash
cd /path/to/glpi/plugins
git clone https://github.com/mateusfelixdias/shareticket.git
```

Then install and enable through GLPI's plugin management interface.

## Usage

1. Open any existing ticket in GLPI
2. Look for the **Share** button in the ticket header area
3. Click the button to copy the ticket URL to your clipboard
4. Paste the URL anywhere you need to share it

The copied URL format is:
```
https://your-glpi-domain/front/ticket.form.php?id=<TICKET_ID>
```

## Screenshots

*Coming soon*

## Author

**Mateus Felipe Gonçalves**
- Website: [https://mateusf.com](https://mateusf.com)
- Email: contact@mateusf.com

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/mateusfelixdias/shareticket/issues) on GitHub.

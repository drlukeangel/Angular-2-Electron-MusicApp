# Angular 2 Electron Music App

A modern desktop music player application built with Angular 2 and Electron, providing a seamless desktop experience for managing and playing your music library.

## Features

- **Desktop Music Player**: Native desktop application experience
- **Angular 2 Framework**: Modern, component-based architecture
- **Electron Integration**: Cross-platform desktop application support
- **Music Library Management**: Browse and organize your music collection
- **Audio Playback**: Play various audio formats (MP3, WAV, OGG, etc.)
- **Playlist Support**: Create and manage custom playlists
- **Modern UI**: Clean, responsive user interface

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.x or higher)
- **npm** (v6.x or higher) or **yarn**
- **Git**

## Installation

1. Clone the repository:
```bash
git clone https://github.com/drlukeangel/Angular-2-Electron-MusicApp.git
cd Angular-2-Electron-MusicApp
```

2. Install dependencies:
```bash
npm install
```

## Development

### Running in Development Mode

Start the Angular development server and Electron:

```bash
npm run dev
```

This will:
- Compile the Angular application
- Start the development server
- Launch the Electron application

### Building the Application

#### Development Build
```bash
npm run build
```

#### Production Build
```bash
npm run build:prod
```

### Running Tests

```bash
npm test
```

## Project Structure

```
Angular-2-Electron-MusicApp/
├── src/
│   ├── app/                 # Angular application
│   │   ├── components/      # UI components
│   │   ├── services/        # Services (audio, playlist, etc.)
│   │   ├── models/          # Data models
│   │   └── app.module.ts    # Main application module
│   ├── assets/              # Static assets (images, icons)
│   ├── environments/        # Environment configurations
│   └── index.html           # Main HTML file
├── electron/
│   └── main.ts              # Electron main process
├── dist/                    # Compiled output
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Technologies Used

- **Angular 2+**: Front-end framework
- **Electron**: Desktop application framework
- **TypeScript**: Programming language
- **RxJS**: Reactive programming
- **HTML5 Audio API**: Audio playback
- **Bootstrap/Material**: UI components (optional)

## Building for Production

### Windows
```bash
npm run electron:build:windows
```

### macOS
```bash
npm run electron:build:mac
```

### Linux
```bash
npm run electron:build:linux
```

## Features Roadmap

- [x] Basic project structure
- [ ] Music library browser
- [ ] Audio playback controls
- [ ] Playlist management
- [ ] Search functionality
- [ ] Equalizer
- [ ] Visualizations
- [ ] Keyboard shortcuts
- [ ] Theme customization
- [ ] Cross-platform builds

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Angular team for the amazing framework
- Electron team for making desktop apps accessible
- All contributors to this project

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Note**: This is an active project under development. Features and documentation will be updated regularly.

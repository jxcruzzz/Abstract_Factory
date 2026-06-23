namespace FactoryAbstract {
    interface Song {
        play(): void;
    }

    interface Album {
        playAlbum(): void;
    }

    // Productos Spotify
    class SpotifySong implements Song {
        play(): void {
            console.log('Reproduciendo Bzrp Music Sessions | Daddy Yankee en Spotify...');
        }
    }

    class SpotifyAlbum implements Album {
        playAlbum(): void {
            console.log('Reproduciendo álbum (Un verano sin ti) en Spotify...');
        }
    }

    // Productos Apple Music
    class AppleSong implements Song {
        play(): void {
            console.log('Reproduciendo Is It True true | Tame Impala en Apple Music...');
        }
    }

    class AppleAlbum implements Album {
        playAlbum(): void {
            console.log('Reproduciendo álbum (afroLOVA 25) en Apple Music...');
        }
    }

    // Productos YouTube Music
    class YoutubeSong implements Song {
        play(): void {
            console.log('Reproduciendo Ser Parte | Siddhartha en YouTube Music...');
        }
    }

    class YoutubeAlbum implements Album {
        playAlbum(): void {
            console.log('Reproduciendo álbum (HIT ME HARD AND SOFT) en YouTube Music...');
        }
    }

    // Interface Factory
    interface MusicFactory {
        createSong(): Song;
        createAlbum(): Album;
    }

    class SpotifyFactory implements MusicFactory {
        createSong(): Song {
            return new SpotifySong();
        }

        createAlbum(): Album {
            return new SpotifyAlbum();
        }
    }

    class AppleMusicFactory implements MusicFactory {
        createSong(): Song {
            return new AppleSong();
        }

        createAlbum(): Album {
            return new AppleAlbum();
        }
    }

    class YoutubeMusicFactory implements MusicFactory {
        createSong(): Song {
            return new YoutubeSong();
        }

        createAlbum(): Album {
            return new YoutubeAlbum();
        }
    }

  // Cliente
    class StreamingPlatform {
        constructor(private factory: MusicFactory) {}

        playContent(): void {
            const song = this.factory.createSong();
            const album = this.factory.createAlbum();

            song.play();
            album.playAlbum();

            console.log('Contenido listo para reproducirse');
        }
    }

    function main() {
        let factory: MusicFactory;

        const platformType = prompt(
            '¿Qué plataforma deseas usar? (1.- Spotify / 2.- Apple Music / 3.- YouTube Music)'
        );

        if (platformType === 'Spotify' || platformType === '1') {
            factory = new SpotifyFactory();
        } else if (platformType === 'Apple Music' || platformType === '2') {
            factory = new AppleMusicFactory();
        } else {
            factory = new YoutubeMusicFactory();
        }

        const platform = new StreamingPlatform(factory);
        platform.playContent();
    }

    main();
}
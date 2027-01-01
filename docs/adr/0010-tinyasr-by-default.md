# 0010. TinyASR, on the device, is the default speech service

Accepted 1 January 2027. Decided by the owner.

TinyASR recognises Hindi and Kannada inside the browser, so her voice is not sent anywhere, and it needs no internet after the first download. It replaces the browser's own service, which was the first choice until now and may send her voice to an online service. Parents can still choose that one.

**Options not chosen:** the browser's service as the default (nothing to download, but her voice may leave the device); an online service such as Google's Chirp or Sarvam (needs a server, costs money, and her voice leaves the device).

**Consequences**

- The first use downloads 30 to 40 MB for each language, and a fairly fast computer is needed.
- The files (about 75 MB) are fetched at a fixed version when the site is built, and checked against fingerprints. They are not in git. We have to move to newer versions ourselves.
- TinyASR's own live mode was too slow on the test computer (words appeared after about 1.4 s in Hindi and 2.8 s in Kannada). So `listener.ts` hears the current phrase again from its beginning instead, which took about 0.4 to 0.5 s for 4 seconds of sound.

**Look at this again when** the services have been compared with her own voice. So far only recordings of adults have been tried.

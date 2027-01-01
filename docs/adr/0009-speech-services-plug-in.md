# 0009. Speech services plug in behind one interface

Accepted 1 January 2027. Decided by the owner.

The owner wants several Indian languages and to test several speech services. So every service follows one interface (`src/speech/service.ts`) and is listed in `src/speech/services.ts`. The game and the comparison page use only the interface. Each service must say whether her voice may leave the device, and parents are told before the microphone starts.

**Consequences:** a new service is one file and one line in the list. Services that send her voice anywhere need the owner's agreement first.

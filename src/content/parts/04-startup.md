## The sound of switching on
**The short version:** Computers first beeped at power-on to report that they were alive and had passed their own checks, because the screen wasn't always ready to say so. From the late 1980s, sound hardware turned that report into a chord, and companies began hiring musicians to write it. Microsoft dropped the sound with Windows 8 and Apple with the 2016 MacBook Pro; both have since brought it back.

### Why did old computers beep when you turned them on?
The beep meant the machine had checked itself and found nothing wrong. A PC's firmware runs a power-on self-test before the monitor has been set up, so an early fault can't be printed on screen and has to be signaled with lights or sound.[^com-techrepublic]

The IBM PC of the early 1980s had a small vocabulary. One short beep: all well. One long and one short: replace the system board.[^com-x-ibmmap] One long and two short: trouble with the video. If the fault came earlier still, there was no beep at all, just a machine that looked dead.[^com-5150] Later Phoenix firmware got chattier, and from 1994 it used four bursts of beeps separated by pauses, so that 4-2-3-1 was a sentence you could look up.[^com-techrepublic]

Other machines were terser. The user guide for the 1981 BBC Micro[^com-chm-bbc] tells new owners to expect a short beep and a red caps lock light.[^com-bbcguide] Andy Hertzfeld, who wrote the original Macintosh's startup routine, remembered the Apple II's beep as a way "to let you know that it was alive."[^com-make]

The code never fully died. Apple still documents beeps for Macs: one every five seconds means the computer can't find any memory, and three followed by a five-second pause means the memory failed a check.[^com-applebeeps]

### Who made the first Macintosh startup sound?
By Hertzfeld's account, he wrote the code and Charlie Kellner supplied the idea. The 1981 prototype could only make square waves, so Hertzfeld had it sweep upward in a whoop. A redesign in August 1982 added 8-bit samples, and the team wanted something better to go with them.[^com-mactrast]

Kellner had come over from the Apple II group and had designed the alphaSyntauri, a music synthesizer for that computer. He suggested filling the sound buffer with a plain square wave, then averaging each sample with its neighbor over and over until everything flattened out. The harsh edges melt as the note plays. Hertzfeld coded it, and it stayed until the Macintosh II arrived in 1987.[^com-mactrast]

Kellner also decided the case was muffling the speaker and drilled a dime-sized hole in one to prove it, with printed graphs. Steve Jobs listened to both machines, said "There's not enough improvement!" and that was the end of the hole.[^com-mactrast]

### Who created the Mac startup chime, and what chord is it?
Jim Reekes made it, and by his account it is a C major chord "played with both hands stretched out as wide as possible." He recorded it at home on a Korg Wavestation, blending pan pipes with something like a stick hit.[^com-musicthing] The notes are stacked in the order of the harmonic series, with an E on top, under chorus and reverb.[^com-x-popsci]

Reekes joined Apple in 1988 and looked after the Mac's sound software. He couldn't stand the "tri-tone" the Mac II played at startup, which people mostly heard after a crash.[^com-letitbeep] He wanted a palate cleanser.[^com-musicthing] He asked to replace it and was told no.[^com-99pi] He put it into the build anyway, when no one was around:[^com-99pi] "I had to basically not ask for permission, but ask for forgiveness."[^com-letitbeep] It shipped in the Quadra 700 in 1991.[^com-99pi]

It did not take over at once. The first Power Macs played a guitar strum by Stanley Jordan, which Reekes thought lacked power. He heard secondhand that when Jobs returned in 1997 he wanted a single sound for every Mac, and that it should be the Quadra's.[^com-musicthing] The version in use today dates to either the Power Mac 9500 of 1995[^com-x-popsci] or the iMac G3 of 1998,[^com-fastco] depending on whom you ask.

The chord moved on the way. Apple's trademark filing describes a G flat/F sharp major chord, flat by about 30 cents, which is roughly a third of a semitone.[^com-macrumors-tm] So the chime that Reekes played in C is registered in something close to F sharp. Reekes thinks the shift was probably an accident, and the musician Richard Mainwaring found that switching a 1993 Mac chime from 48 kHz to 44.1 kHz dropped it to the modern pitch.[^com-x-popsci] The US registration was reported in December 2012, six months after the filing;[^com-macrumors-tm] [the ownership chapter](/ownership/) covers how sounds get registered.

### What does "sosumi" mean?
Say it aloud: "so sue me." Reekes named the Mac alert sound during a dispute with Apple Corps, the Beatles' company, which objected to Apple putting music features in its computers. Apple's lawyers went through the names looking for anything musical, and even a programming command called "note" had to be renamed.[^com-letitbeep]

One of the alert sounds had a musical name too. Reekes has remembered it as both "chimes"[^com-letitbeep] and "Xylophone."[^com-9to5] He submitted the new name as a Japanese word meaning nothing musical, and it was approved.[^com-letitbeep] He made the camera shutter sound as well, from his own Canon AE-1, and gets no royalties for any of them.[^com-9to5]

### Why did Apple remove the startup chime, and when did it come back?
The chime vanished from the MacBook Pro in October 2016 and returned with macOS Big Sur in 2020. The 2016 laptops started up when the lid opened or the charger went in, so a sound announcing that you had pressed a button made less sense.[^com-bigsur] Apple's reasons weren't clear at launch.[^com-fortune]

Something practical went with it: the chime had also told owners that the machine had run its self-check.[^com-fortune] Reekes compared the silence to walking into a restaurant where "there's no one there to greet you."[^com-9to5] Big Sur switched the sound back on by default[^com-bigsur] and added a checkbox, "Play sound on startup," that earlier systems never had.[^com-applesetting]

### Who composed the Windows startup sounds?
A different person nearly every time. Windows 95's composer, Brian Eno, is the famous one, but the list also includes a staff engineer, a contest winner and the guitarist from King Crimson.

| Version | Year | Credited to | What it is |
| --- | --- | --- | --- |
| Windows 3.1 | 1992 | Uncredited | The "ta-da"[^com-tada] |
| Windows 95 | 1995[^com-x-loc] | Brian Eno | Ambient, atmospheric[^com-tada] |
| Windows NT 4.0 | 1996 | Matthew Felton, engineer | Very synthetic, in wide stereo[^com-tada] |
| Windows 98 | 1998[^com-x-mshistory] | Ken Kato, winner of a contest among about 20 designers | Bright, layered and sparkly[^com-tada] |
| Windows 2000 and Me | 2000[^com-x-iu] | Steven Ray Allen | Piano, strings, French horns, a faint voice[^com-tada] |
| Windows XP | 2001[^com-x-mshistory] | Bill Brown, with sound designer Tom Ozanich | Recorded with the Seattle Symphony[^com-tada] |
| Windows Vista | 2006[^com-x-mshistory] | Robert Fripp, Steve Ball, Tucker Martine | Four chords in four seconds[^com-cbs][^com-fripp] |
| Windows 11 | 2021 | Phi Bui, with Josh Cain and Savoy Schuler | A version named "Petals"[^com-logon] |

For Vista, Fripp recorded about six hours of guitar over two days.[^com-tada] Some 2,000 submissions had been whittled down by the time it was done.[^com-npr] The four chords match the four colors of the Windows graphic, the rhythm says "Win-dows Vis-ta," and the whole effort took 18 months for a set of 45 sounds.[^com-cbs] A cheerful clapping version lost out because it sounded too much like a commercial.[^com-redmond] Fripp is credited with the melody, Ball with the harmony and Martine with the rhythm.[^com-fripp]

### What did Brian Eno say about the Windows 95 sound?
He said the brief was a pile of adjectives with a stopwatch at the bottom. In 1996 he recalled an agency asking for something inspiring, universal, optimistic and sentimental, then adding "and it must be 3 1/4 seconds long."[^com-fastco][^com-x-oldnew] He compared the job to "making a tiny little jewel," and said he wrote 84 of them.[^com-codinghorror] Years later he remembered a limit of 3.8 seconds, about 150 adjectives and 83 pieces.[^com-tada] The one Microsoft released runs about six seconds.[^com-smithsonian][^com-fastco]

As for the equipment: "I wrote it on a Mac."[^com-silicon] The work also did him some good. After all that fussing over fractions of a second, he found that a creative jam in his own music had broken.[^com-codinghorror] In 2025 the Library of Congress added the sound to the National Recording Registry, one of 25 recordings chosen that year.[^com-x-loc]

### Why did Windows 8 have no startup sound?
Jensen Harris, one of the people in charge of how Windows 8 looked and felt, decided that a computer used in bed late at night shouldn't blare every time it opened. His own laptop had once woken a sleeping baby. "It didn't seem modern anymore," he said.[^com-logon]

A sound had been made. Matthew Bennett wrote a three-note version, and a four-note relative with an added low note was set aside for Microsoft's Surface computers but never shipped.[^com-surface] When Harris changed his mind, the engineers in charge of startup speed said it was too late. The file shipped anyway, sitting unused in a media folder.[^com-logon]

The Linux system Ubuntu went quiet the same year, switching off its login sound in version 12.04.[^com-ubuntu] Windows 10 had no startup sound either. It returned in 2021 with Windows 11, partly for people with impaired vision, who had no other way to tell that the machine was ready for them.[^com-logon]

### Who made the PlayStation startup sound, and which consoles hide extra ones?
Takafumi Fujisawa of Sony made it in 1994, after the prototype was built that spring. He was already working on the console's sound chip and firmware, so he knew exactly how little ROM he could have. It took two weeks to plan and about two days in the studio.[^com-psblog]

The sound opens quietly so as not to startle anyone, then swells through rich strings and what Fujisawa calls "C major dominant motion" and finishes in twinkling perfect fourths, by which point the player knows the hardware works and the disc has been read. If the disc can't be read, the reversed swoosh loops. The tuning shifts as well, from standard equal temperament toward pure intervals. A take with Fujisawa whispering the console's name was dropped, since a machine that spoke felt like too much.[^com-psblog]

Microsoft's first Xbox had eight seconds to fill while the disks spun up, and about 25 KB to fill them with. Brian Schmidt wrote a tiny sequencer that played the audio chip live, adding three low-resolution samples: thunder, a cannon and a glockenspiel.[^com-xbox] For the Xbox 360 in 2005, Michael Sweet and the studio Audiobrain ended on an inhaled breath.[^com-x-audiobrain] The last two seconds were built to detach for use as an audio logo.[^com-20kxbox]

The GameCube keeps secrets. Hold the Z button as it starts and the usual jingle becomes a squeaky toy and a child's laugh.[^com-kotaku] Hold Z on four controllers and you get ninja noises.[^com-gameinformer]

Nintendo's other machines have their own habits:

- **Game Boy (1989):**[^com-nintendo] a two-note "da-ding" as the logo stops scrolling.[^com-fastco] The console checks the cartridge's copy of that logo against its own and freezes if they don't match.[^com-catskull]
- **Nintendo DS (2004):**[^com-nintendo] a two-tone chime with an echo.[^com-gamespot]
- **Switch (2017):**[^com-nintendo] no jingle at everyday power-on, only a fanfare the first time.[^com-nintendolife] The snap in its ads is a Joy-Con clicking into place; the Switch 2 swaps it for a clap.[^com-comicbook]

Sega put its name in. The voiced "Sega" that opens Sonic the Hedgehog got in, programmer Yuji Naka recalled, because a planned sound-select screen wasn't finished in time, which freed the cartridge space.[^com-gamesradar] The shouted version is a separate thing: Jimbo Matison of the ad agency Colossal Pictures recorded it, and Sega's North American marketing used it for much of the 1990s.[^com-timeext] The Dreamcast's brief startup piece was composed by Ryuichi Sakamoto.[^com-gamespot]

### Why did dial-up modems make that noise?
Because two modems were negotiating out loud over a telephone line, and the speaker let you listen in. The screeching was the data itself.[^com-x-qz]

First came the dial tone and the number, in ordinary touch tones. The far end answered, and the pair swapped short bursts of data to settle on a protocol. A special tone, flipping its phase at intervals, told the phone network to turn off its echo control. Then each side played test tones to learn how badly the line mangled them, picked a speed, and moved to scrambled data, which sounds like hiss. After that the speaker cut out. Anyone who preferred silence could send the command ATM0 before dialing.[^com-windytan]

[The startup sounds page](/startups/) has more.

[[MODULE:startups]]

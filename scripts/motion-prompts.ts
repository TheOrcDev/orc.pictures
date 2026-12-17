// Motion prompts behind the orc GIFs, kept as a record of how each one was animated.
// The orc set and most Videorc GIFs were rendered with xAI Grok Imagine, which is no longer used
// (cost). New GIFs are animated from keyframes instead: Cozy Studio makes the still and the edited
// keyframes (see .agents/skills/orc-gif/SKILL.md) and scripts/keyframe-animate.py animates them.
// scripts/cursor-image.sh (Cursor GenerateImage) is only a fallback for when Studio is down.

// Seconds per Grok render; GIFs not listed used 4.
export const DURATIONS: Record<string, number> = {
  annoyed: 6,
  celebrate: 6,
  congratulations: 6,
  "crazy-nod": 5,
  "beach-lounge": 6,
  approves: 6,
  damn: 6,
  fishing: 6,
  flashback: 8,
  phew: 5,
  "something-good": 6,
  "start-camera": 6,
  "touch-grass": 6,
  wink: 4,
  facepalm: 5,
  "im-out": 6,
  "ship-it": 6,
  nope: 5,
  shrug: 5,
  morning: 5,
  please: 5,
  "mic-drop": 5,
  oops: 5,
  noted: 5,
  "mind-blown": 5,
  handshake: 5,
  "push-to-main": 5,
  searching: 6,
  sailing: 6,
  santa: 6,
  "orcish-salute": 5,
  "strong-orc": 6,
  "power-up": 6,
  "proud-of-you": 6,
  "peer-pressure": 5,
  "join-us": 5,
};

export const PROMPTS: Record<string, string> = {
  angry:
    "The orc shouts in anger, a short roar, shoulders heaving, glare holding on the camera. Locked camera.",
  approves:
    "He lines the stamp up, drops his shoulder, and slams it onto the parchment. The red mark is the same width and height as the stamp face. He lifts the stamp, looks down at the mark, and gives a small proud nod. Then the camera zooms in until APPROVED fills the frame. Closed-mouth grin. Mouth stays closed, no talking.",
  annoyed:
    "The orc watches, eyes narrowing, a small exasperated blink and a tiny head tilt. He stays annoyed. His hands never rise. He does not touch his face or nose. He does not shout. Mouth stays closed, no talking. Locked camera.",
  beach:
    "The orc lifts the skull cocktail and takes a sip, a relaxed beach grin, ocean behind him. Locked camera.",
  "beach-lounge":
    "He is already lying in the hammock, which sways gently. He lifts the coconut, takes one small sip through the straw, then lowers it and settles back with a content grin. Only one hand holds the coconut; the other stays behind his head. He does not sit up. Mouth stays closed after the sip. Palm fronds and waves move softly. Locked camera.",
  "burn-it-with-fire":
    "The orc thrusts both hands forward and blasts a roaring jet of fire at the cursed book and papers, flames growing as they catch. Determined burn-it glare holding. Mouth stays closed, no talking. Locked camera.",
  celebrate:
    "The orc pumps his fist in celebration, balloons bobbing beside him and confetti drifting down. His joyful grin holds. No talking. Locked camera.",
  champagne:
    "The orc toasts with the champagne flute, a knowing smirk, a small raise of the glass and a point. Locked camera.",
  clap:
    "The orc claps his hands in applause, a warm approving grin holding, a few more claps. Locked camera.",
  congratulations:
    "The orc keeps his eyes open the whole time, looking proudly at the person just out of frame to the right. He lifts his hand off their shoulder and brings it down in one single hearty slap, then grips the shoulder firmly and gives it a warm, proud little shake, and nods once approvingly with a big proud grin. Only that shoulder is ever visible; no other face or body enters the frame. He does not close his eyes, does not turn to the camera, does not clap and does not pat repeatedly. No talking. No text, no captions. His hair, scar, earring, tusks, face and clothes stay exactly the same. Locked camera, no zoom, no cut.",
  cooked:
    "The orc stirs the pot with gusto, steam rising, then lifts his chin with a proud, happy grin and a small satisfied nod, clearly enjoying his cooking. The word COOKED stays readable. Natural character motion, locked camera.",
  "crazy-nod":
    "Slow zoom in on his face. Small quick yes nods the whole time: chin dips a little, then pops back up, over and over. Closed-mouth smirk stays. Eyes stay open. He does not bow, lean, or open his mouth. Hands stay down.",
  curious:
    "The orc leans in a little closer, tilts his head, eyes widening with curiosity, a small interested blink. Locked camera.",
  dance:
    "The orc dances, swaying and stepping, arms moving to the groove, joyful grin holding. Locked camera.",
  damn:
    "He starts looking aside. Then he leans back, one eyebrow lifts, and his mouth shapes a silent damn. A small impressed nod follows. No shouting. Locked camera.",
  doit:
    "The orc grins warmly, gives an encouraging thumbs-up, and a small you-got-this nod. Locked camera.",
  doubt:
    "The orc raises one eyebrow, tilts his head, and side-eyes the camera with a skeptical look. Subtle breathing. Locked camera, no zoom.",
  ew: "The orc recoils hard from something gross just off-frame, face scrunching into an exaggerated EWWW grimace, lips pulled back over clenched teeth, turning his head away and raising one hand as if he can't bear to look. His tongue stays inside his mouth. Nothing gross ever appears in frame. No talking. Locked camera.",
  // Flashback is a composite: this take, three animated memories under a faint overlay of his face, then the take reversed.
  facepalm:
    "The sergeant lets out a long weary sigh, then slowly lifts his open hand and presses his palm flat over his eyes and brow in a facepalm, his head tipping down into his hand. He holds the facepalm and gives a small slow disappointed head shake inside his palm. Mouth stays closed, no talking. His braided beard, scar, face and armor stay exactly the same. Locked camera, no zoom, no cut.",
  flashback:
    "He gazes into the distance by the campfire, then slowly closes his eyes within the first second and keeps them closed for the rest of the shot, breathing slowly and deeply as old battles return to him. Mouth stays closed, no talking. Firelight flickers on his face. Locked camera, no zoom, no cut.",
  fire:
    "Flames flicker around the orc and in his palm, a confident fire grin holding, firelight moving on his face. Locked camera.",
  fishing:
    "The fishing line tugs. He leans back a little and lifts the rod, a small splash in the water, then settles with a satisfied closed-mouth grin. Mouth stays closed, no talking. Locked camera.",
  flex: "The orc flexes both biceps harder, a cocky grin holding, a small proud pump of the arms. Locked camera.",
  "for-the-horde":
    "The orc charges forward with the army, ranks running behind him, then bellows a rallying war cry, fist raised. Keep the wide shot and the army in frame. Locked camera, no zoom to a close-up.",
  gold: "The orc sits on the treasure and grins richer as coins shift and glint. A small satisfied chuckle in the shoulders. Locked camera.",
  handshake:
    "A normal, firm business handshake: the clasped hands move straight up and down in a short vertical line, three quick pumps, up, down, up, down, up, down, and then stop and stay still. The hands never move sideways, forward, backward or in circles, and his elbow stays in place. Then, still holding the grip without moving it, he gives one confident nod with a pleased grin, his eyes open, looking at the person just out of frame to the right. Only that hand and forearm are ever visible; no other face or body enters the frame. He does not turn to the camera and does not let go. No talking. No text, no captions. His hair, beard, tusks, face and clothes stay exactly the same. Locked camera: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  happy:
    "The orc laughs happily, a warm chuckle shaking his shoulders, eyes crinkling, grin holding. Locked camera.",
  heart:
    "The orc holds the heart-shaped hands toward the camera, a warm affectionate smile, a small fond blink. Locked camera.",
  hype:
    "The orc pumps both fists, bouncing with hype, wide excited grin holding. Locked camera.",
  icecream:
    "The orc lifts the vanilla ice cream cone to his mouth and takes one quick, small lick, then lowers it a little and smiles with his mouth closed, a happy yum blink. The tongue shows only briefly during the lick. The ice cream keeps its shape. Locked camera.",
  "im-out":
    "He pushes the swinging door open and walks out of the tavern into the bright sunny street, away from the camera, never turning around. As he steps through the doorway he lazily raises one hand over his shoulder in a casual goodbye wave without looking back, then keeps walking down the street. The swinging doors swing back behind him. His axe stays strapped on his back. Locked camera, no zoom, no cut.",
  // Grok Imagine via Cursor's GenerateVideo (take 3 of 3), full 5 s plus a 0.5 s hold. An eased
  // 1.16x punch-in to his face is added in post as the jaw drops (1.15 to 1.85 s).
  impossible:
    "Static shot on a tripod. The orc stays centered in exactly the same spot and at the same size for the whole clip; his shoulders, chest and the striped tents and flags behind him never move, only his head moves. For the first second he stares straight at the viewer with a calm, steady face, mouth closed. Then his eyes slowly widen in quiet disbelief, both eyebrows lift high and his forehead creases upward, and his lower jaw goes slack and hangs open: a loose, speechless, slack-jawed gape, as if he is too stunned to say a word. It is not a roar, not a shout and not angry: his eyebrows go up, never down, and he does not bare his teeth. Inside his open mouth there is only darkness and his tongue resting low; his only teeth are the same two big white tusks jutting up from his lower jaw, no fangs, no rows of teeth. Then, with his jaw still hanging open and his wide eyes locked on the viewer the whole time, he slowly shakes his head no in disbelief: his head swings a little to one side and straight back, a little to the other side and straight back, then once more to the first side and back to center. It is a steady side-to-side head shake, three small swings, each only a few degrees; he never turns to look away, never glances to the side and never stops facing the viewer, and both of his eyes and both tusks stay visible the whole time. Then he holds that stunned, wide-eyed, slack-jawed stare at the viewer completely still until the end. No talking. His short black hair, his scars, his broken nose, his fur collar, leather jerkin, iron pauldron and the sunny tournament ground stay exactly the same. No text, no captions, no effects. Locked camera: the camera never moves, no tilt, no zoom, no push-in, no pan, no dolly, no cut.",
  "in-love":
    "The orc looks smitten, a dreamy sigh, hands over his heart, a warm in-love blink. Locked camera.",
  // Redo: Grok take 3 of 3. In post, a slow 7 px downward camera tilt was undone (each frame shifted
  // back against the static background, 1.5% crop), a 0.5 s end hold was added, and the "JOIN US"
  // caption was drawn with Pillow (Impact, white with a dark outline), popping in at 2.4 s.
  "join-us":
    "Static shot on a tripod, like a still photograph that has come to life. Locked camera: the framing, the size of everything and the edges of the picture stay exactly the same for the whole clip; nothing gets bigger or closer. Two big, muscular orc warriors sit at the two ends of a log bench in a sunny orcish village, with a wide empty spot on the bench between them. Each one keeps exactly his own face the whole time: the bald one on the left with red war paint, and the one on the right with short dark hair and a short beard. Both keep their heads upright and centered above their shoulders, facing the viewer, with their eyes open and on the viewer the whole time; they do not lean, tilt or turn their heads. Both stay friendly and happy the whole time, grinning, never frowning and never scowling. First, the right warrior reaches over to the middle of the empty bench and slaps his big open hand down flat on the bare wood twice, slap, slap, right in the empty spot between them, while the left warrior grins. Then both call out to the viewer in a loud, happy, friendly shout, mouths open wide, and both raise one big arm high and wave the viewer over with big, rowdy beckoning waves, the open hand sweeping toward themselves, come here, come here, two or three times. Each one waves with only one arm, the arm out to his side, so his hand never passes in front of his face; their hands never come together and they never clap. Then both lower their arms, put their hands back on their knees and grin wide at the viewer until the end. Their bodies stay seated in the same place, and their raised arms stay inside the picture. Both are orcs, not humans: their big white tusks stay clearly visible the whole time, even with their mouths open. Their faces, war paint, beard, hair, scars, fur and leather gear, the axes leaning against the bench, the bench, the huts, totems and banners stay exactly the same. The banners stir a little in the breeze. No text, no captions, no letters, no speech bubbles, no effects. The camera never moves: no zoom, no push-in, no pan, no dolly, no cut.",
  laugh:
    "The orc laughs hard, mouth open, shoulders shaking, head tipping back a little, joyful laugh holding. Locked camera.",
  livestream:
    "The orc looks at the camera and holds still, mouth closed, one small blink. No talking, no nodding, no waving. Locked camera.",
  "mic-drop":
    "He holds the war horn out in front of him at chest height and looks at the viewer with total confidence. Then his fingers spring open and the horn falls, tumbling straight down out of the bottom of the frame, while his empty open hand stays up in the air for a moment, fingers spread. Then he slowly folds his arms across his chest, raises his chin and gives a smug, satisfied half-smile, and holds that pose. Mouth stays closed, no talking. No text, no captions. His mohawk, braided beard, tusks, face, cloak and chainmail stay exactly the same. Locked camera on a tripod: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  "mind-blown":
    "He reads the scroll, then suddenly his eyes go wide and his jaw drops in amazement. He lets the scroll fall onto the workbench, raises both hands and touches his fingertips to his temples, then flings his hands outward away from his head with his fingers spread wide in a mind-blown gesture, and holds that pose, staring at the viewer in stunned awe. No smoke, no sparks, no explosion effects, no text, no captions, only the gesture. His bald head, eyebrows, braided goatee, tusks, face and clothes stay exactly the same. Locked camera on a tripod: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  morning:
    "He raises the steaming mug to his lips, tilts it and takes a real, slow sip of hot coffee, his lips touching the rim between his tusks, his eyes closed. Then he lowers the mug back to chest height, swallows, lets out a contented sigh with a warm, satisfied closed-mouth smile, and opens his eyes to the viewer with a sleepy good-morning look. Steam keeps rising from the coffee. One hand holds the mug the whole time. Mouth stays closed except for the sip, no talking. His hair, tusks, face and shirt stay exactly the same. Locked camera, no zoom, no cut.",
  "my-man":
    "He holds a finger pistol at the viewer. His hand gives one small upward jerk, like a playful kick, with no flash, no sparks, no smoke, and no projectile. Then his closed-mouth grin widens, he winks his left eye, and he gives one confident nod. He holds the wink, the grin, and the finger pistol. Mouth stays closed, no talking. No text, no captions, no effects. His hair, tusks, face, clothes and the town stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  nod: "The orc nods his head yes twice and holds the thumbs-up, a satisfied blink. His hair, face and outfit stay exactly the same throughout. Natural character animation, locked camera, no zoom or pan.",
  nope:
    "He slowly shakes his head no, side to side, two or three slow deliberate shakes, keeping his arms firmly crossed and his flat, unimpressed look, then stares back at the viewer. Absolutely not. Mouth stays closed, no talking. His helmet, beard, tusks, face and armor stay exactly the same. The banners flutter softly in the courtyard. Locked camera, no zoom, no cut.",
  noted:
    "He looks down, dips the quill into the inkwell and quickly writes a short note on the parchment ledger, then looks up at the viewer and gives one firm, decisive nod: noted. He holds a calm, businesslike look at the end. Mouth stays closed, no talking. His spectacles, hair, beard, tusks, face and clothes stay exactly the same. The banners flutter softly. Locked camera, no zoom, no cut.",
  online:
    "The orc looks at the camera and gives a small hello wave, a friendly blink, available and here. Locked camera.",
  // Orc smile repaints the pre-restyle topknot orc. It's rendered at 720p with a locked camera, and the zoom to his face (1.75x, eased) is added afterwards with zoompan; Grok's own push-ins warp his face.
  oops:
    "He leans a little more weight on the crate stack and it starts to wobble. The top crates tip over and tumble away out of the right side of the frame. He flinches and grimaces with his teeth clenched, glances after the fallen crates, then turns back to the viewer, rubs the back of his head with one hand and gives a sheepish, apologetic grin. No text, no captions, no lettering anywhere. His hair, pencil, tusks, face and clothes stay exactly the same. Locked camera on a tripod: the framing and the background stay exactly the same the whole time, the camera does not pan, does not move back, no zoom, no cut.",
  "orc-smile":
    "The orc keeps eye contact with the viewer the whole time. Subtle and slow, like a real actor: his slight knowing smirk gradually widens into a warm, pleased closed-mouth smile, his cheeks lifting and his eyes crinkling and narrowing kindly, with a very slight tilt of his head. He holds the warm smile at the end. He does not nod and does not blink. Mouth stays closed, his tusks stay in place. His topknot, beard, face, fur and armor stay exactly the same. The fire and torches flicker softly. Locked camera, no zoom, no cut.",
  "orcish-salute":
    "He draws a breath and lifts his right fist, bringing it across his body, and strikes it firmly against the left side of his chest, over his heart, with one solid thump, his chest plate and fur mantle jolting from the blow. He keeps his fist pressed over his heart, raises his chin a little and gives one slow, solemn, respectful nod, his head dipping down and coming back up, his eyes open and steady on the viewer. Then he holds the salute perfectly still with a proud, honorable look. The war banners keep fluttering in the wind behind him. No talking. No text, no captions. His shaved head, war paint, scar, tusks, face, fur mantle and armor stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  // Grok Imagine via Cursor's GenerateVideo (take 3 of 3), full 5 s plus a 0.6 s hold. The still
  // recreates the "trust me, bro" meme layout (Akakichi no Eleven) with three new orcs.
  "peer-pressure":
    "Static shot on a tripod. Locked camera: the framing stays exactly the same for the whole clip. There are three orcs and each one keeps exactly his own face the whole time. In the background, the shaved-head orc by the fence stands with his arms crossed and his chin raised, wearing a smug, confident smirk. Right at the start, in the first two seconds, he gives one slow, small, confident nod straight down and back up: his chin dips down a little and then rises back up to exactly where it started, still facing the same way, his head never turning to the side. Then he holds completely still with his chin raised and his smirk for the rest of the clip. The big orc in the left foreground, with the scar across his cheek, short messy dark hair and two big white tusks, keeps his head turned toward the orc beside him and keeps looking down at that orc with half-lidded eyes the whole time; he never turns his face toward the camera. He leans in just a little closer toward that orc, his head staying in the same part of the picture. His sly, smug, closed-mouth grin slowly widens into a knowing, scheming smile, his lips stay closed, and he slowly raises both eyebrows knowingly while his eyes stay half-lidded and open. His big green hand stays resting flat on the other orc's shoulder and gives two small, slow, persuasive pats: the palm lifts only a little, just a few centimeters, and pats down on the shoulder, then lifts a little and pats down again, then rests there; his fingers stay together and relaxed. The orc in the right foreground, seen only from behind (the back of his head, his pointed ear and his shoulder in a linen shirt), barely moves and never turns around; his face never shows. Mouths stay closed, no talking. All three are orcs: the left orc's two big white tusks stay clearly visible the whole time, and so do the background orc's tusks. Their faces, hair, the scar, the red vest, the linen shirts, the fence, the straw training dummy, the trees and the sunny village green stay exactly the same. No text, no captions, no effects. The camera never moves: no zoom, no push-in, no pan, no dolly, no cut.",
  phew:
    "He wipes his wrist across his brow and lowers that arm, lets out a happy relieved breath with his shoulders dropping, then opens his eyes and beams a big cheerful grin at the camera with a small happy chuckle. His other hand keeps the axe resting on his shoulder. No sweat, no smoke, no breath cloud. No talking. His hair, scars, tusks, face, fur and armor stay exactly the same. The grass and banners sway gently in the breeze. Locked camera, no zoom, no cut.",
  pickaxe:
    "The orc swings the pickaxe into the rock wall, stone chips and dust flying, then hauls it back for another strike. Focused work grimace. Mouth stays closed, no talking. Locked camera.",
  please:
    "Keeping his palms pressed together in front of his chest, he gives his hands two small hopeful shakes, tilts his head a little to one side, raises his eyebrows a bit higher and widens his warm, charming, hopeful smile, politely asking a friendly favor. Then he holds that hopeful look at the viewer. Friendly and good-natured, not sad and not desperate. Mouth stays closed, no talking. No text, no captions. His hair, earring, tusks, face and clothes stay exactly the same. Locked camera: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  popcorn:
    "The orc eats popcorn from the bucket, chewing and watching something off-camera with amused eyes. Locked camera.",
  "power-up":
    "He pulls the cork out with his thumb, tips his head back and gulps down the glowing green potion in one go, then tosses the empty flask away over his shoulder. He clenches both fists at his sides, plants his feet and tenses his whole body. A bright glowing green aura bursts up around him like flames, crackling with little green sparks, his eyes glow bright green, his muscles swell bigger, and the wind from the burst whips the leaves and grass around him. He ends in a powerful stance, fists clenched, grinning fiercely at the viewer with the green aura still blazing around him. No talking. No text, no captions. His face, bald tattooed head, tusks, nose ring, vest and bracer stay the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  proud:
    "The orc puffs his chest, proud smile widening, hair and fur moving in a light breeze. Heroic but subtle. Locked camera.",
  "proud-of-you":
    "His stern look slowly softens. His eyes grow a little misty and shine, and a warm, proud smile spreads across his face, his tusks showing. He gives one small, slow nod of approval, his head dipping only slightly and coming back up, his eyes open and fixed warmly on the viewer. Then he lifts one hand from his crossed arms and wipes the corner of one eye with his thumb, trying to hide that he is moved, and lets out a small proud chuckle, his chest swelling. He keeps smiling at the viewer with his eyes open. No talking. No text, no captions. His face, shaved head, grey beard, scars, tusks and outfit stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "push-to-main":
    "He presses the big red button firmly with his index finger: the button clicks down into its brass ring and springs back up as he lifts his finger. Right after the click, the big gears on the wall behind him start turning. He straightens up, looks at the viewer with a proud, satisfied, confident grin, his eyes open, and gives one small nod. Job done. His finger is the only thing that touches the button. The brass plate and its engraved words stay exactly the same and never change. No talking. No new text, no captions. His head, goggles, tusks, face, shirt and apron stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  ready:
    "The armored orc tightens his grip on the axe and shifts into a ready stance, determined breath. Locked camera.",
  reading:
    "The heavy book lies open flat on the table and never moves or lifts. Both pages are covered in lines of handwritten ink script that stay printed on the paper: the writing never moves, crawls, changes or slides, it stays fixed on each page like real ink. His head stays still and bowed, and his eyes stay down on the book the whole time: he never looks up, never looks at the viewer, his eyelids stay lowered as he reads. His hand on the right side of the picture, already resting next to the book, moves onto the outer top corner of the right-hand page, and his fingers pick up that corner of the top sheet. That one page is hinged at the spine: its inner edge stays fixed in the spine the whole time. His fingers lift the corner, and the page rises in a smooth arc, standing up over the spine, then his hand carries it over to the left side and lays it flat on the left stack of pages. The turning sheet also carries lines of handwritten script on both sides, printed on the paper, and the page underneath it shows more lines of handwritten script. His fingers let go and his hand goes back to rest on the table at the right side of the book. His hand on the left side of the picture stays resting on the table and does not move. Only that one page moves; every other page stays flat, and nothing floats in the air. The page keeps its size and shape. Mouth stays closed, no talking. No captions, no text overlays, no effects. His hair, beard, tusks, face, clothes, the table and the library stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  sad: "The warrior looks downcast, a slow sad blink, a small sniff and a heavy slump of his shoulders. Mouth stays closed. Locked camera.",
  sailing:
    "The ship sails steadily forward across the sparkling sea under full sail. The deck gently rises and falls with the swell, the huge white sails billow and ripple in the strong wind, the rigging sways, waves and white spray rush past the hull, and seagulls glide by overhead. The captain stands firm at the wheel with both hands on it, turns the wheel a little to steer, and gazes out ahead over the sea with a calm, content, confident smile, his eyes open, the wind tugging at his coat and the tails of his bandana. No talking. No text, no captions. His bandana, beard, tusks, earring, face and coat stay exactly the same. The camera rides along with the ship: the framing stays the same, no zoom, no cut.",
  salute:
    "The orc holds a firm military salute, a slight blink, armor catching light. Respectful, locked camera.",
  santa:
    "He holds the red present out toward the viewer and offers it with a small friendly push forward, as if handing it over. Then, keeping his face turned toward the viewer the whole time, he reaches up over his shoulder into the sack without looking at it, pulls out a second wrapped present, a green box with a red bow, and holds both presents out toward the viewer with a warm, jolly, closed-mouth grin, his eyes open and twinkling, looking at the viewer. Soft snowflakes drift down. His face is always visible: he never turns his head away, and his two big white tusks stay clearly visible the whole time. No talking. No text, no captions. His Santa hat, white beard, tusks, green orc face, red coat and mittens stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  searching:
    "He glances at the rolled scroll in his hand, shakes his head, and tosses it over his shoulder. Then he digs into the chest with both hands, pushing the odds and ends aside and peering in, and pulls out an old boot, frowns at it and drops it back in. He looks up and glances left, then right, around the attic with a puzzled, searching frown and a raised eyebrow, then goes back to rummaging in the chest. His eyes stay open. No talking. No text, no captions. His mohawk, scar, tusks, face, vest and bracers stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  seriously:
    "The orc stares unamused, slow blink, almost no expression change. Deadpan. Locked camera.",
  "ship-it":
    "He gives the ship one mighty shove. The ship slides down the wooden slipway away from him, splashes into the bay and glides out onto the water with its sail filling in the breeze. He straightens up, plants both fists on his hips and watches it sail away, then turns to the viewer with a proud, satisfied nod: job done. He does not clap, and his hands stay on his hips. Mouth stays closed, no talking. His hair, goggles, face and apron stay exactly the same. Locked camera, no zoom, no cut.",
  shrug:
    "A classic shrug. His elbows stay tucked at his sides while his forearms lift off the counter and turn his palms up at waist height, and at the same time he raises his shoulders up toward his ears, tilts his head slightly, raises his eyebrows and gives a lopsided clueless half-smile: no idea. His hands never rise above his chest. He holds the shrug for a moment, then drops his shoulders and rests his hands back on the counter. Mouth stays closed, no talking. His hair, earring, face and clothes stay exactly the same. Locked camera: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  sir: "The orc stands at attention and gives a sharp yes-sir nod. Locked camera.",
  sleep:
    "The orc sleeps, chest rising and falling, a tiny sleepy sway. Soft breathing motion. Locked camera.",
  smash:
    "He starts staring at the intact laptop, fist raised, about to smash. Then he slams his fist through the laptop, keys and shards flying, fierce look holding. Locked camera.",
  smell:
    "The orc lifts his head, closes his eyes, and inhales a pleasant smell, a quiet content sniff. Mouth stays closed, no talking. Locked camera.",
  "something-good":
    "The orc rubs his hands together over the feast, a small finishing gesture with both hands. His knowing smile grows wider, like something good is coming, and he looks at the camera. No talking. Locked camera.",
  spotted:
    "The orc's eyes widen as he realizes he has been seen, a small caught flinch toward the camera. Locked camera.",
  "start-camera":
    "The orc presses the button on the small camera with his index finger. The camera's red record light clicks on. He pulls his hand back and looks into the lens, starting the livestream, a small ready blink. Mouth stays closed, no talking. Locked camera.",
  stars:
    "The orc looks amazed, eyes sparkling, a small wow lean forward. Locked camera.",
  "strong-orc":
    "He draws in a deep breath, his huge shoulders rising, then tightens his grip and squeezes the huge boulder between his hands and arms with all his might, his muscles bulging. Cracks race across the boulder, then it bursts apart into chunks of rock and a puff of dust that tumble down to the ground. He brushes the dust off his hands and grins proudly at the viewer with his eyes open. No talking. No text, no captions. His face, tusks, topknot, belt and wrist wraps stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  surprise:
    "A small surprise jolt. Eyes stay wide. His mouth stays in a small gasp and does not open wider. He leans back a little, then holds the shocked face. He does not shout. Hands stay down. One continuous close shot: locked camera, no cut, no zoom out.",
  sweat:
    "The orc looks nervously at the camera, sweat beading on his brow, a tense gulp, a small anxious blink. Locked camera.",
  tear: "A single tear rolls slowly down the warrior's scarred cheek. He blinks once, jaw tight, emotional but holding still. Mouth stays closed. Locked camera.",
  thankyou:
    "The orc gives a grateful nod and a warm smile, a slight bow of thanks, his hand staying on his chest. His hair, face and outfit stay exactly the same throughout. Locked camera.",
  thinking:
    "The orc looks up and to the side, deep in thought, eyes slowly drifting as he ponders, a slow blink, a small thoughtful purse of the lips. His hands stay down and never touch his head or face. Mouth stays closed. Locked camera.",
  toldyou:
    "The orc smirks I-told-you-so, a smug little nod and knowing glance. Locked camera.",
  "touch-grass":
    "Wide locked shot of the forest. He stays small in the distance and walks farther down the path, away from the camera. The trees stay large. The camera does not zoom in or move closer.",
  velocity:
    "The orc sprints toward the glowing gateway, pumping his arms, dust kicking up, high velocity. Keep the goal ahead in frame. Locked camera, no zoom.",
  victory:
    "The orc celebrates the win with a short victorious motion and a proud grin. Locked camera.",
  waiting:
    "The orc waits with arms crossed, glances aside, a small impatient shift, then looks back. Mouth stays closed. Locked camera.",
  wave:
    "The orc waves hello with his raised hand beside his head, a warm friendly smile holding, a couple of side-to-side waves. His hand never passes in front of his face. Locked camera.",
  wink:
    "Both eyes start open. He winks once with his left eye only: the left eye closes, then opens again. His right eye stays wide open the whole time and never blinks. One single wink. Closed-mouth sly smile. Mouth stays closed. Locked camera, no zoom.",
  working:
    "The orc types on the laptop, fingers moving, screen glow on his face, a focused blink. Locked camera.",
  // Grok Imagine via Cursor's GenerateVideo, trimmed to 3.5 s plus a 0.7 s hold. The X button and
  // "Doubt" are drawn in post with Pillow and pop in at 2.2 s, as the squint lands.
  "x-doubt":
    "Static shot on a tripod. The orc detective in the brown fedora stays in exactly the same spot on the left side of the picture, the same size, for the whole clip; the dark empty office on the right side of the picture stays dark and empty. For the first second he looks straight at the viewer with a calm, neutral face. Then, over about one second, his eyes narrow into a doubtful, skeptical side-squint: both eyelids lower halfway, his eyes glance a little to the side, his left eyebrow rises while his right eyebrow presses down, and his chin lifts a tiny bit so his head tilts back slightly. His face stays turned toward the viewer. He then holds that suspicious, unconvinced squint completely still until the end. His mouth stays closed, no talking, no smile. He is an orc, not a human: his two big white tusks stay clearly visible the whole time. His fedora, its dark band, his tusks, his face, his red tie, white collar and brown suit stay exactly the same. No text, no captions, no effects. Locked camera: the camera never moves, no zoom, no push-in, no pan, no dolly, no cut.",
};

// Videorc versions: the dark, photoreal cyber orc. Each still is generated from scratch, so its motion prompt is its own.
export const VIDEORC_DURATIONS: Record<string, number> = {
  angry: 5,
  annoyed: 6,
  approves: 6,
  beach: 5,
  "beach-lounge": 6,
  "burn-it-with-fire": 6,
  celebrate: 6,
  champagne: 5,
  clap: 5,
  congratulations: 6,
  cooked: 6,
  "crazy-nod": 5,
  curious: 5,
  damn: 6,
  dance: 5,
  doit: 5,
  doubt: 5,
  ew: 5,
  facepalm: 5,
  fire: 5,
  fishing: 6,
  flashback: 6,
  flex: 5,
  "for-the-horde": 6,
  gold: 5,
  handshake: 5,
  happy: 5,
  heart: 5,
  hype: 5,
  icecream: 5,
  "im-out": 6,
  "in-love": 5,
  laugh: 5,
  livestream: 5,
  "mic-drop": 5,
  "mind-blown": 5,
  morning: 5,
  nod: 5,
  nope: 5,
  noted: 5,
  online: 5,
  oops: 5,
  "orc-smile": 6,
  "orcish-salute": 5,
  phew: 5,
  pickaxe: 5,
  please: 5,
  popcorn: 5,
  "power-up": 6,
  proud: 5,
  "proud-of-you": 6,
  "push-to-main": 5,
  ready: 5,
  sad: 5,
  sailing: 6,
  salute: 4,
  santa: 4,
  searching: 6,
  seriously: 4,
  "ship-it": 6,
  shrug: 5,
  sleep: 5,
  smash: 5,
  smell: 5,
  "something-good": 6,
  spotted: 4,
  stars: 4,
  "start-camera": 6,
  "strong-orc": 6,
  surprise: 4,
  tear: 4,
  thankyou: 4,
  thinking: 5,
  toldyou: 4,
  "touch-grass": 5,
  velocity: 5,
  victory: 4,
  wave: 4,
};

export const VIDEORC_PROMPTS: Record<string, string> = {
  // Orc smile (Videorc): rendered at 720p; the static opening stare is played at 2x afterwards, then a 0.6 s hold.
  angry:
    "He glares at the viewer, then his fury breaks: he leans forward a little and lets out one short furious roar, mouth wide open, tusks bared, shoulders heaving, his red eyes flaring blazing bright. Then he closes his mouth and holds the furious glare at the viewer, breathing hard. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  annoyed:
    "He watches the viewer with an irritated stare, then rolls his eyes slowly up and to the side in an exaggerated, exasperated eye-roll, lets out a long, heavy, annoyed sigh through his nose with his big shoulders rising and dropping, and gives a tiny, irritated head shake. Then he looks back at the viewer with flat, narrowed, unimpressed eyes. His eyes keep their dim red glow the whole time and never turn white. His arms stay crossed and his hands never rise. He does not touch his face. He does not shout. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  approves:
    "Cursor keyframes over the still: the round stamp pressed flat on the paper, and a round red APPROVED seal on the paper (moved under the stamp). He lifts the stamp a touch, slams it down with a camera shake and an eye flash, lifts it to reveal the round seal, then his red eyes flare. Slow push-in.",
  beach:
    "He lifts the skull cocktail, takes one sip through the straw, lowers it and gives the viewer a relaxed, satisfied grin, mouth closed after the sip. The dark waves roll in behind him and the palm fronds sway. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "beach-lounge":
    "He is already lying in the hammock, which sways gently. He lifts the coconut, takes one small sip through the straw, then lowers it and settles back with a content, smug grin. Only one hand holds the coconut; the other stays behind his head. He does not sit up. Mouth stays closed after the sip. The palm fronds and the waves move softly. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "burn-it-with-fire":
    "He thrusts both palms forward and a roaring jet of fire blasts from the vents in his steel gauntlets onto the cursed book and papers, the flames catching and growing. He keeps blasting with a cold, determined glare, his red eyes glowing, mouth closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  celebrate:
    "He pumps his raised fist in celebration two times with a wide, fierce grin, his red eyes flaring brighter, while the black and red balloons bob beside him and silver and red confetti drifts down. His joyful grin holds. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  champagne:
    "He raises the champagne flute toward the viewer in a toast with a knowing smirk, gives it a small lift, then points at the viewer with one finger of the hand holding the glass. He holds the smug toast, mouth closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  clap:
    "He claps his hands together four times in applause with a warm, approving grin, then gives one small nod. His hands stay in front of his chest. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  congratulations:
    "He keeps his eyes open the whole time, looking proudly at the person just out of frame to the right. He lifts his hand off their shoulder and brings it down in one single hearty slap, then grips the shoulder firmly, gives it a warm proud little shake, and nods once approvingly with a big proud grin. Only that shoulder is ever visible; no other face or body enters the frame. He does not close his eyes, does not turn to the camera, does not clap and does not pat repeatedly. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  cooked:
    "He stirs the pot with gusto, steam rising, then lifts his chin with a proud, happy grin and a small satisfied nod, clearly enjoying his cooking. The word COOKED on the red neon sign stays readable and unchanged. No talking. No captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "crazy-nod":
    "Small quick yes nods the whole time: his chin dips a little, then pops back up, over and over, faster and faster, with a manic closed-mouth smirk and wide intense eyes, his red eyes glowing. Eyes stay open. He does not bow, lean or open his mouth. Hands stay down. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  curious:
    "He leans in a little closer toward the viewer, tilts his head to one side, his eyes widening with curiosity and his red eyes glowing a little brighter, then gives a small, interested blink. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  damn:
    "He starts looking off to the side. Then he turns his eyes to the viewer, leans back a little, one eyebrow lifts high, and his mouth shapes a silent, impressed damn. A small impressed nod follows. No shouting, no talking sound. The rain keeps falling. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  dance:
    "He dances to the beat, swaying his shoulders and bobbing his head, his arms moving to the groove, a joyful, fierce grin holding, the red laser beams sweeping through the haze behind him. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  doit:
    "He grins warmly at the viewer, pushes his thumbs-up a little toward the viewer and gives a firm, encouraging you-got-this nod. His red eyes glow a little brighter. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  doubt:
    "He raises one eyebrow higher, tilts his head a little and side-eyes the viewer with a skeptical look, his lips pressing together. Subtle breathing. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  ew:
    "He recoils hard from something gross just off-frame to his right, his face scrunching into an exaggerated EWWW grimace, lips pulled back over clenched teeth, turning his head away and raising one hand as if he can't bear to look. His tongue stays inside his mouth. Nothing gross ever appears in frame. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  facepalm:
    "He lets out a long weary sigh, then slowly lifts his open steel hand and presses his palm flat over his eyes and brow in a facepalm, his head tipping down into his hand. He holds the facepalm and gives a small, slow, disappointed head shake inside his palm. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  fire:
    "The flames flicker and roar around him and in his open palm, embers swirling up into the dark. He grins confidently with a dangerous look, his red eyes glowing, the firelight moving on his face and his metal plates. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  fishing:
    "The fishing line tugs hard. He leans back a little and lifts the rod, a small splash in the water, then settles back with a satisfied closed-mouth grin. Mouth stays closed. The red lantern flickers. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  flashback:
    "He gazes into the distance by the campfire, then slowly closes his eyes within the first second and keeps them closed for the rest of the shot, breathing slowly and deeply as old battles return to him. The red holographic memories of charging warriors and clashing axes flicker and drift in the smoke behind him. Mouth stays closed. Firelight flickers on his face. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  flex:
    "He flexes both biceps harder, his muscles bulging, a cocky grin holding, then gives a small proud pump of the arms. His red eyes flare a little brighter. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "for-the-horde":
    "He charges forward with the army, the ranks running behind him, then bellows a rallying war cry with his fist raised, his red eyes blazing. Keep the wide shot and the army in frame. Locked camera, no zoom to a close-up. No text, no captions. His face, tusks, metal skull plates and armor stay exactly the same.",
  gold:
    "He sits on the treasure and his grin grows richer as the coins shift and glint around him. A small satisfied chuckle moves his shoulders. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  handshake:
    "A normal, firm business handshake: the clasped hands move straight up and down in a short vertical line, three quick pumps, up, down, up, down, up, down, and then stop and stay still. The hands never move sideways, forward, backward or in circles, and his elbow stays in place. Then, still holding the grip without moving it, he gives one confident nod with a pleased grin, his eyes open, looking at the person just out of frame to the right. Only that hand and forearm are ever visible; no other face or body enters the frame. He does not turn to the camera and does not let go. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  happy:
    "He laughs happily, a warm chuckle shaking his shoulders, his eyes crinkling, his big grin holding. His red eyes glow warmly. Eyes stay open. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  heart:
    "He holds the heart-shaped hands toward the viewer with a warm, affectionate smile and a small fond blink, giving the heart a small push toward the viewer. His hands keep the heart shape the whole time. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  hype:
    "He pumps both fists, bouncing with hype, a wide, excited grin holding, his red eyes flaring bright with excitement. His fists stay inside the frame. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  icecream:
    "He lifts the vanilla ice cream cone to his mouth and takes one quick, small lick, then lowers it a little and smiles with his mouth closed, a happy yum blink. His tongue only appears for the one quick lick and goes straight back in; it never hangs out. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "im-out":
    "He keeps walking away from the camera down the corridor toward the red-lit exit, never turning around. As he walks he lazily raises one hand over his shoulder in a casual goodbye wave without looking back, then keeps walking and steps out through the doorway. No talking. No text, no captions. His metal skull plates and coat stay exactly the same. Locked camera, no zoom, no cut.",
  impossible:
    "Cursor keyframes over the still: a calm cold stare and his eyes blinking shut. He blinks twice, his red eyes going dark, then a smash cut and crash zoom land on his jaw-dropped face as his red eyes flare, and he slowly shakes his head in disbelief (soft warps).",
  "in-love":
    "He looks smitten, lets out a dreamy sigh with his hands over his heart, his head tilting a little more, and gives a warm, in-love blink, his red eyes glowing softly. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  laugh:
    "He laughs hard, mouth open, shoulders shaking, head tipping back a little, a joyful laugh holding. His tongue stays inside his mouth. Eyes stay open. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  livestream:
    "He looks at the camera and holds still, mouth closed, with one small blink. The red LIVE light glows and the monitors flicker softly behind him. No talking, no nodding, no waving. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "mic-drop":
    "He holds the microphone out in front of him at chest height and looks at the viewer with total confidence. Then his fingers spring open and the microphone falls, tumbling straight down out of the bottom of the frame, while his empty open hand stays up in the air for a moment, fingers spread. Then he slowly folds his arms across his chest, raises his chin and gives a smug, satisfied half-smile, and holds that pose. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera on a tripod: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  "mind-blown":
    "He reads the tablet, then suddenly his eyes go wide and his jaw drops in amazement. He lets the tablet drop onto the desk, raises both hands and touches his fingertips to his temples, then flings his hands outward away from his head with his fingers spread wide in a mind-blown gesture, and holds that pose, staring at the viewer in stunned awe. No smoke, no sparks, no explosion effects, only the gesture. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera on a tripod: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  morning:
    "He raises the steaming mug to his lips, tilts it and takes a real, slow sip of hot coffee, his lips touching the rim between his tusks, his eyes closed. Then he lowers the mug back to chest height, swallows, lets out a contented sigh with a warm, satisfied closed-mouth smile, and opens his eyes to the viewer with a sleepy good-morning look. Steam keeps rising from the coffee. Mouth stays closed except for the sip. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  nod:
    "He nods his head yes twice and holds the thumbs-up, then gives one satisfied blink. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  nope:
    "He slowly shakes his head no, side to side, two or three slow deliberate shakes, keeping his arms firmly crossed and his flat, unimpressed look, then stares back at the viewer. Absolutely not. Mouth stays closed. The red warning lights pulse softly. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  noted:
    "He looks down and quickly writes a short note on the tablet with the stylus, then looks up at the viewer and gives one firm, decisive nod: noted. He holds a calm, businesslike look at the end. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  online:
    "He looks at the camera and gives a small hello wave with his raised hand, a friendly blink, available and here. His hand never passes in front of his face. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  oops:
    "He leans a little more weight on the stack of server cases and it starts to wobble. The top cases tip over and tumble away out of the right side of the frame. He flinches and grimaces with his teeth clenched, glances after the fallen cases, then turns back to the viewer, rubs the back of his head with one hand and gives a sheepish, apologetic grin. No talking. No text, no captions, no lettering anywhere. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera on a tripod: the framing and the background stay exactly the same the whole time, the camera does not pan, does not move back, no zoom, no cut.",
  "orc-smile":
    "He keeps eye contact with the viewer the whole time. Slow and controlled, like a real actor: his cold, still stare holds for a moment, then a slow, confident, menacing smile spreads across his face, the corners of his mouth pulling up and his lips parting just enough to show his teeth between his big tusks, his cheeks lifting and his eyes narrowing a little. His red eyes flare brighter for a moment as he smiles. He holds the dangerous smile at the end. He does not nod and does not blink, and his eyes stay open. No talking. No text, no captions. His metal skull plates, bolts, cables, tusks, ears, ear rings, face and jacket stay exactly the same. The monitors behind him flicker softly and the red LIVE light glows. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "orcish-salute":
    "He draws a breath and lifts his right fist, bringing it across his body, and strikes it firmly against the left side of his chest, over his heart, with one solid thump. He keeps his fist pressed over his heart, raises his chin a little and gives one slow, solemn, respectful nod, his eyes open and steady on the viewer, his red eyes glowing brighter. Then he holds the salute perfectly still with a proud, honorable look. The banners sway softly. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  phew:
    "He wipes his forearm across his brow and lowers that arm, lets out a big relieved breath with his shoulders dropping, then beams a big cheerful grin at the viewer with a small happy chuckle. No sweat, no smoke from his mouth, no breath cloud. Eyes open at the end. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  pickaxe:
    "He swings the pickaxe into the rock wall, stone chips and red crystal shards flying, then hauls it back for another strike. Focused work grimace. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  please:
    "Keeping his palms pressed together in front of his chest, he gives his hands two small hopeful shakes, tilts his head a little to one side, raises his eyebrows a bit higher and widens his warm, charming, hopeful smile, politely asking a friendly favor. Then he holds that hopeful look at the viewer. Friendly and good-natured, not sad and not desperate. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  popcorn:
    "He eats popcorn from the bucket, tossing a few pieces into his mouth and chewing, watching something off-camera with amused eyes and a growing smirk. The screen light flickers on his face. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "power-up":
    "He pulls the cork out with his thumb, tips his head back and gulps down the glowing red potion in one go, then tosses the empty flask away over his shoulder. He clenches both fists at his sides and tenses his whole body. A blazing red aura bursts up around him like flames, crackling with red sparks, his red eyes blaze brighter and his muscles swell. He ends in a powerful stance, fists clenched, grinning fiercely at the viewer with the red aura still blazing around him. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  proud:
    "He puffs his chest out, his proud smile widening, his coat and the flag moving in the night wind. Heroic but subtle. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "proud-of-you":
    "His stern look slowly softens. His eyes grow a little misty and shine, and a warm, proud smile spreads across his face, his tusks showing. He gives one small, slow nod of approval, his eyes open and fixed warmly on the viewer. Then he lifts one hand from his crossed arms and wipes the corner of one eye with his thumb, trying to hide that he is moved, and lets out a small proud chuckle. He keeps smiling at the viewer with his eyes open. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "push-to-main":
    "He presses the big red button firmly with his index finger: the button clicks down into its steel ring and springs back up as he lifts his finger. Right after the click, all the server lights behind him flash red and start blinking fast. He straightens up, looks at the viewer with a proud, confident grin, his eyes open, and gives one small nod. Job done. His finger is the only thing that touches the button. The steel plate and its engraved words stay exactly the same and never change. No talking. No new text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  ready:
    "He tightens his grip on the axe and shifts into a ready combat stance, takes a determined breath, his red eyes flaring brighter. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  sad:
    "He looks downcast, gives a slow sad blink, a small sniff and a heavy slump of his shoulders, his red eyes dimming. The rain keeps falling. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  sailing:
    "The ship sails steadily forward across the dark sea under full red sails. The deck gently rises and falls with the swell, the sails billow and ripple in the wind, spray flies over the rail and the red lanterns swing. He holds the wheel with a confident look, eyes on the horizon, then glances at the viewer with a small grin. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  salute:
    "He holds the firm military salute, gives a slight blink, his red eyes glowing steadily. Respectful. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  santa:
    "He holds the red present out toward the viewer and offers it with a small friendly push forward, as if handing it over, with a warm, jolly, closed-mouth grin, his eyes open and twinkling red. Soft snowflakes drift down. He is an orc, not a human: his two big tusks stay clearly visible the whole time and he never grows a long beard. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  searching:
    "He glances at the cable in his hand, shakes his head and tosses it over his shoulder. Then he digs into the crate with both hands, pushing the gear aside and peering in, pulls out an old black boot, frowns at it and drops it back in. He looks up and glances left, then right, with a puzzled, searching frown and a raised eyebrow, then goes back to rummaging in the crate. His eyes stay open. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  seriously:
    "He stares at the viewer unamused, gives one slow deadpan blink, and his expression barely changes. Deadpan. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "ship-it":
    "He gives the sleek black speedboat one mighty shove. The boat slides down the ramp away from him, splashes into the dark water and speeds out into the harbor, its red lights glowing. He straightens up, plants his fists on his hips and gives one proud nod toward the viewer. Job done. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  shrug:
    "A classic shrug. His elbows stay tucked at his sides while his forearms lift off the counter and turn his palms up at waist height, and at the same time he raises his shoulders up toward his ears, tilts his head slightly, raises his eyebrows and gives a lopsided clueless half-smile: no idea. His hands never rise above his chest. He holds the shrug for a moment, then drops his shoulders and rests his hands back on the counter. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, the camera does not move back, no zoom, no cut.",
  sir:
    "Soft warps over the still, no extra keyframe: the crown dips more than the chin for one sharp yes-sir nod, and his red eyes flare at the bottom of it. Slow push-in.",
  sleep:
    "He sleeps peacefully, his chest slowly rising and falling, a tiny sleepy sway of his head. His eyes stay closed the whole time. Soft breathing motion. The monitors glow softly behind him. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  smash:
    "He stares at the intact laptop with his fist raised, about to smash. Then he slams his fist down through the laptop, keys and shards flying, his red eyes blazing, his fierce look holding. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  smell:
    "He lifts his head, closes his eyes and slowly inhales the pleasant smell rising from the steaming bowl, a quiet, content sniff and a happy little smile. Mouth stays closed. The steam keeps rising. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "something-good":
    "He rubs his hands together over the feast, then makes a small finishing gesture with both hands. His knowing smile grows wider, like something good is coming, and he looks at the viewer with a sly, excited look, his red eyes glinting. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  spotted:
    "His eyes widen as he realizes he has been seen, he gives a small caught flinch toward the viewer and freezes, holding the hard drive. The red security light sweeps across him. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  stars:
    "He looks amazed, his eyes sparkling, his red eyes shimmering with little star-like glints, and he gives a small wow lean forward. Mouth stays only slightly open. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "start-camera":
    "He presses the record button on the small camera with his index finger. The camera's red record light clicks on. He pulls his hand back and looks into the lens with a confident look, starting the stream, and gives a small nod. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "strong-orc":
    "He draws in a deep breath, his huge shoulders rising, then tightens his grip and squeezes the huge boulder between his hands and arms with all his might, his muscles bulging and his red eyes blazing. Cracks race across the boulder, then it bursts apart into chunks of rock and a puff of dust that tumble to the ground. He brushes the dust off his hands and grins proudly at the viewer with his eyes open. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  surprise:
    "A small surprise jolt. His eyes stay wide and his red eyes flare. His mouth stays in a small gasp and does not open wider. He leans back a little, then holds the shocked face. He does not shout. His hands stay down. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  sweat:
    "Cursor keyframes over the still: his head beaded with sweat, and his natural eye glancing each way. Sweat beads up over his scalp and face while his natural eye darts left and right and his cyber lens flickers red. Slow push-in.",
  tear:
    "A single tear rolls slowly down his scarred cheek, catching the red light. He blinks once, jaw tight, emotional but holding still. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  thankyou:
    "He gives a grateful nod and a warm smile, a slight bow of thanks, his hand staying on his chest. His red eyes glow warmly. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  thinking:
    "He looks up and to the side, deep in thought, his eyes slowly drifting as he ponders, a slow blink and a small thoughtful purse of the lips. His hands stay down and never touch his face. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  toldyou:
    "He smirks I-told-you-so, gives a smug little nod and a knowing glance at the viewer. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  "touch-grass":
    "He slowly lowers his hand and presses his palm into the long grass, feels it between his fingers, and his hard face relaxes into a calm, peaceful little smile as the grass sways in the night breeze. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  velocity:
    "He sprints forward at high velocity, pumping his arms, sparks and dust kicking up, the red tunnel lights streaking past behind him. Keep him in frame, running toward the viewer. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera on him, no cut.",
  victory:
    "He celebrates the win: he pumps both fists down and back up with a short victorious roar, his red eyes blazing, then holds a proud, triumphant grin. His fists stay inside the frame. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",
  wave:
    "He waves hello with his raised hand beside his head, a warm friendly smile holding, a couple of side-to-side waves. His hand never passes in front of his face. Mouth stays closed. No talking. No text, no captions. His face, tusks, metal skull plates, ear rings and clothes stay exactly the same. Locked camera: the framing stays exactly the same, no zoom, no pan, no cut.",  wink:
    "Cursor keyframe over the still: his left eye closed. Both eyes start open; the left eye closes and reopens once while his cyber eye flares red. Slow push-in.",
  waiting:
    "Cursor keyframe over the still: his fingers resting on his crossed forearm. Soft warps tap the fingers impatiently, he heaves one annoyed sigh and glares with his red eyes, and the platform signals blink. Slow push-in.",
  working:
    "Cursor keyframe over the still: his left hand lifted over the keys. Soft warps tap his fingers on the keys as the keys and screens flicker; twice his left hand lifts and strikes, the second time with a camera shake, a red keyboard flash and his eyes flaring. Slow push-in.",

};

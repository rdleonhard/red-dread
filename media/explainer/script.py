"""Narration. Each line: (caption, tag, pause_after_seconds). The caption is exactly what is spoken.
tag: which corner tag is up while the line is spoken (None = no tag)."""
P = 'Published'

# How the synthetic voice should say some words. Captions always show the spelling on the left.
SAY_NAME = {'Leonhard': 'Leonhard', 'prokaryotes': 'pro-carry-oats', 'Apothecary': 'Apothecary', 'cyanobacterium': 'sigh-anno-bacterium'}

SCENES = [
 ('title', [
  ('The Red Dread.', None, .5),
  ("This is Leonhard's conjecture.", None, 2.0)]),
 ('rise', [
  ('Picture the sea when red algae spread across its surface.', None, .7),
  ('Researchers have read molecules preserved in rock as a rise of red algae, 780 to 717 million years ago.', P, .8),
  ('With them came bacteria that made their poisons. Leonhard calls that team the Apothecary.', None, .8),
  ("Leonhard's claim is that every animal lineage met them. Each one adapted, or went extinct.", None, .7),
  ('He calls that time the Red Dread.', None, 1.4)]),
 ('blows', [
  ('Why go near? Leonhard thinks famine drove animals up, toward the surface.', None, .8),
  ('Researchers have found that many seaweeds today kill coral tissue where they touch it.', P, .7),
  ('And a red seaweed, given fragments of its own cell wall, made eight times more of its bromine compounds.', P, .9),
  ('So Leonhard pictures two blows. The first on contact.', None, .7),
  ('The second, far worse, if the animal keeps moving.', None, 1.4)]),
 ('sleep', [
  ('Here is his prediction. Sleep began as the answer.', None, .7),
  ('You hit something. Every cell stops, at once. The body sinks.', None, .8),
  ('And the order came from bacteria the animal inherits. Their signal was melatonin.', None, 1.0),
  ('Researchers have found that a jellyfish sleeps, with no central nervous system.', P, .7),
  ('In the larvae of a marine worm, melatonin lengthens the pauses in swimming at night.', P, .7),
  ('Researchers have found bacteria that make melatonin.', P, .7),
  ('And Hydra raised without its bacteria contracts far less often. Returning them partly restores the rhythm.', P, 1.4)]),
 ('red', [
  ('The next step was to avoid the first blow altogether.', None, .7),
  ('Leonhard thinks prokaryotes with primitive eyes came first, to tell a real threat from a false alarm.', None, .8),
  ('Researchers have found that a single cyanobacterium focuses light like a lens, and steers by it.', P, .8),
  ('Then came the ability to see red. See red, and sleep.', None, .8),
  ('Leonhard holds that red was the first colour animals could tell apart.', None, 1.4)]),
 ('blue', [
  ('And the all clear? Leonhard thinks it was blue, the light that reaches deepest.', None, .8),
  ('A jelly could lie dormant in deep water, and wait for it.', None, .8),
  ('Researchers have found an ancient family of blue-light receptors in corals, tied to the timing of spawning.', P, .8),
  ('Leonhard reads blue as the wake-up signal.', None, 1.4)]),
 ('test', [
  ('This can be tested.', None, .6),
  ('Measure the light beneath a red seaweed. Shine it on a box jellyfish.', None, .8),
  ('Researchers have found that its eyes carry a single pigment, and cannot tell colours apart.', P, .8),
  ('So if it goes still under that light, the eyes did not do it.', None, .8),
  ('Then raise the animal without its bacteria. The response should vanish.', None, .7),
  ('Give the bacteria back, and it should return.', None, .8),
  ('If the response stays without them, the claim fails.', None, 1.4)]),
 ('tumor', [
  ('One more part. The first many-celled body, the Great Tumor, was still there.', None, .8),
  ('Leonhard thinks the red algae consumed it entirely, until they began to decline themselves.', None, .9),
  ('And he thinks its remains may be the coral reef.', None, 1.4)]),
 ('close', [
  ('Sleep. The colour red. The pull of blue light.', None, .9),
  ('Leonhard reads each one as an answer to the Red Dread.', None, 1.6)]),
]
END_CARD = 6.8   # silent end card, music only

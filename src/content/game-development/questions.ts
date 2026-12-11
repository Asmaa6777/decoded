/* Question bank for Game Development. Ids are permanent: review history is keyed by them. */

import type { Question } from "@/lib/questions";

export const questions: Question[] = [
  // --- MODULE 1: FOUNDATIONS QUIZ (12 questions) ---
  {
    id: "game-development/foundations-quiz/q1",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "the-six-unity-editor-windows",
    difficulty: 1,
    prompt: "Which Unity Editor window is the main way to navigate and create new files and assets for your project?",
    options: [
      { id: "a", text: "Hierarchy window" },
      { id: "b", text: "Project window" },
      { id: "c", text: "Inspector window" },
      { id: "d", text: "Game View" },
    ],
    correctOptionId: "b",
    explanation:
      "The Project window stores and navigates all project assets and files on disk (scripts, scenes, sprites, audio, prefabs). Hierarchy lists objects in the open scene, Inspector edits the selected item, and Game View previews camera output.",
  },
  {
    id: "game-development/foundations-quiz/q2",
    quiz: "foundations-quiz",
    lesson: "the-game-loop-and-unity-model",
    section: "unitys-six-core-building-blocks",
    difficulty: 1,
    prompt: "An asset type that allows you to store a configured GameObject and create multiple instances later is called a:",
    options: [
      { id: "a", text: "Scene" },
      { id: "b", text: "Prefab" },
      { id: "c", text: "Material" },
      { id: "d", text: "Canvas" },
    ],
    correctOptionId: "b",
    explanation:
      "A Prefab is a reusable GameObject template saved as an asset so you can instantiate identical copies across a level. A Scene is an entire level, a Material controls 3D surface appearance, and a Canvas holds UI elements.",
  },
  {
    id: "game-development/foundations-quiz/q3",
    quiz: "foundations-quiz",
    lesson: "the-game-loop-and-unity-model",
    section: "unitys-six-core-building-blocks",
    difficulty: 1,
    prompt: "Which component must every single GameObject in Unity have?",
    options: [
      { id: "a", text: "Sprite Renderer" },
      { id: "b", text: "Script" },
      { id: "c", text: "Transform" },
      { id: "d", text: "Box Collider" },
    ],
    correctOptionId: "c",
    explanation:
      "Every GameObject, including an Empty GameObject, must have a Transform component storing Position, Rotation, and Scale. Sprite Renderer, Scripts, and Box Colliders are all optional.",
  },
  {
    id: "game-development/foundations-quiz/q4",
    quiz: "foundations-quiz",
    lesson: "the-game-loop-and-unity-model",
    section: "unitys-six-core-building-blocks",
    difficulty: 1,
    prompt: "What is a discrete unit of C# code associated with a GameObject to add custom behavior?",
    options: [
      { id: "a", text: "Script" },
      { id: "b", text: "Sprite" },
      { id: "c", text: "Layer" },
      { id: "d", text: "Scene" },
    ],
    correctOptionId: "a",
    explanation:
      "A Script is a unit of C# code attached to a GameObject as a component. A Sprite is a 2D image, a Layer groups objects for physics or rendering, and a Scene is a level.",
  },
  {
    id: "game-development/foundations-quiz/q5",
    quiz: "foundations-quiz",
    lesson: "the-game-loop-and-unity-model",
    section: "why-programmers-use-a-game-engine",
    difficulty: 1,
    prompt: "True or False: Unity can output games that run on web browsers, mobile devices, consoles, and PCs.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "a",
    explanation:
      "True. Unity is cross-platform and builds for desktop operating systems, mobile phones, consoles, and web browsers via WebGL.",
  },
  {
    id: "game-development/foundations-quiz/q6",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "the-six-unity-editor-windows",
    difficulty: 1,
    prompt: "True or False: By default, a brand new Scene in Unity contains a GameObject named Transform.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. A new Scene starts with Main Camera (and Directional Light in 3D). Transform is a mandatory component on each GameObject, not a default GameObject name.",
  },
  {
    id: "game-development/foundations-quiz/q7",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "the-six-unity-editor-windows",
    difficulty: 1,
    prompt: "True or False: To add a new component to an existing GameObject, you use Add Component from the Project window.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. You click Add Component inside the Inspector window after selecting the GameObject in the Hierarchy.",
  },
  {
    id: "game-development/foundations-quiz/q8",
    quiz: "foundations-quiz",
    lesson: "the-game-loop-and-unity-model",
    section: "unitys-six-core-building-blocks",
    difficulty: 1,
    prompt: "What is a Component in Unity?",
    options: [
      { id: "a", text: "One of the individual parts making up a larger GameObject entity in Unity" },
      { id: "b", text: "A folder of exported sound files" },
      { id: "c", text: "A 3D primitive shape" },
      { id: "d", text: "A build target for mobile devices" },
    ],
    correctOptionId: "a",
    explanation:
      "A Component is an individual functional part attached to a GameObject to give it capabilities such as physics, rendering, audio, or scripted behavior.",
  },
  {
    id: "game-development/foundations-quiz/q9",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "sprites-sprite-renderer-and-assets",
    difficulty: 1,
    prompt: "In Unity, which of the following is considered an Asset?",
    options: [
      { id: "a", text: "3D models" },
      { id: "b", text: "Audio files" },
      { id: "c", text: "Programming script files" },
      { id: "d", text: "All of the above" },
    ],
    correctOptionId: "d",
    explanation:
      "All of the above. Every file stored in the Project window, including 3D models, sprites, audio clips, materials, and C# scripts, is an Asset.",
  },
  {
    id: "game-development/foundations-quiz/q10",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "transform-rect-transform-and-scene-tools",
    difficulty: 1,
    prompt: "Which component houses all other UI elements in Unity?",
    options: [
      { id: "a", text: "Container" },
      { id: "b", text: "UI Holder" },
      { id: "c", text: "Canvas" },
      { id: "d", text: "Transform" },
    ],
    correctOptionId: "c",
    explanation:
      "Canvas is the root UI component that holds and renders every UI element such as text, images, and buttons.",
  },
  {
    id: "game-development/foundations-quiz/q11",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "the-six-unity-editor-windows",
    difficulty: 1,
    prompt: "Which window visually displays the scene with all GameObjects so you can arrange and edit the level?",
    options: [
      { id: "a", text: "Hierarchy window" },
      { id: "b", text: "Project window" },
      { id: "c", text: "Inspector window" },
      { id: "d", text: "Scene View" },
    ],
    correctOptionId: "d",
    explanation:
      "Scene View visually renders the editor workspace for placing and editing objects. Hierarchy lists them by name, Project shows files, and Inspector edits the selected item.",
  },
  {
    id: "game-development/foundations-quiz/q12",
    quiz: "foundations-quiz",
    lesson: "editor-windows-and-transforms",
    section: "sprites-sprite-renderer-and-assets",
    difficulty: 1,
    prompt: "True or False: Unity 2D uses the Rigidbody component to display a sprite on screen.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. Sprite Renderer displays a 2D sprite image; Rigidbody2D handles physics simulation such as gravity and velocity.",
  },

  // --- MODULE 2 & 3: FINAL QUIZ (16 questions) ---
  {
    id: "game-development/final-quiz/q1",
    quiz: "final-quiz",
    lesson: "physics-colliders-and-parenting",
    section: "rigidbody2d-vs-collider2d",
    difficulty: 1,
    prompt: "What component must a GameObject have to be simulated by the Unity physics engine?",
    options: [
      { id: "a", text: "Collider" },
      { id: "b", text: "Physics Raycaster" },
      { id: "c", text: "Rigidbody (or Rigidbody2D)" },
      { id: "d", text: "Transform" },
    ],
    correctOptionId: "c",
    explanation:
      "Rigidbody (3D) or Rigidbody2D (2D) puts an object under Unity's physics simulation for gravity, mass, and velocity. A Collider alone only defines a contact shape.",
  },
  {
    id: "game-development/final-quiz/q2",
    quiz: "final-quiz",
    lesson: "csharp-lifecycle-and-movement",
    section: "the-unity-script-lifecycle",
    difficulty: 1,
    prompt: "Which method runs once right before the first frame update when a GameObject's script is enabled?",
    options: [
      { id: "a", text: "Update()" },
      { id: "b", text: "Start()" },
      { id: "c", text: "FixedUpdate()" },
      { id: "d", text: "LateUpdate()" },
    ],
    correctOptionId: "b",
    explanation:
      "Start() runs once before the first frame update when the script is enabled. Update(), FixedUpdate(), and LateUpdate() run repeatedly during gameplay.",
  },
  {
    id: "game-development/final-quiz/q3",
    quiz: "final-quiz",
    lesson: "csharp-lifecycle-and-movement",
    section: "the-unity-script-lifecycle",
    difficulty: 2,
    prompt: "True or False: The very first Unity lifecycle method that runs on script initialization is Start().",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. Awake() runs first when the script instance is initialized, before Start() is called.",
  },
  {
    id: "game-development/final-quiz/q4",
    quiz: "final-quiz",
    lesson: "csharp-lifecycle-and-movement",
    section: "the-unity-script-lifecycle",
    difficulty: 2,
    prompt: "True or False: You should use Awake() to pass information from one GameObject to another.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. Awake() is meant for internal initialization on the same object because other objects may not be initialized yet. Cross-object communication belongs in Start() or public methods.",
  },
  {
    id: "game-development/final-quiz/q5",
    quiz: "final-quiz",
    lesson: "csharp-lifecycle-and-movement",
    section: "update-vs-fixedupdate",
    difficulty: 2,
    prompt: "Where should you apply physics forces such as rb.AddForce() in Unity C#?",
    options: [
      { id: "a", text: "Start()" },
      { id: "b", text: "Update()" },
      { id: "c", text: "FixedUpdate()" },
      { id: "d", text: "LateUpdate()" },
    ],
    correctOptionId: "c",
    explanation:
      "FixedUpdate() runs on a fixed physics timestep independent of frame rate, making it the right place for Rigidbody forces. Update() is for input/logic, and LateUpdate() is for camera follow.",
  },
  {
    id: "game-development/final-quiz/q6",
    quiz: "final-quiz",
    lesson: "csharp-lifecycle-and-movement",
    section: "input-vectors-and-timedeltatime",
    difficulty: 1,
    prompt: "Why do we multiply movement inside Update() by Time.deltaTime?",
    options: [
      { id: "a", text: "To pause the game automatically" },
      { id: "b", text: "To make movement speed independent of frame rate (FPS)" },
      { id: "c", text: "To convert a 2D vector into a 3D vector" },
      { id: "d", text: "To enable gravity on a Transform" },
    ],
    correctOptionId: "b",
    explanation:
      "Time.deltaTime is the elapsed seconds since the previous frame. Multiplying by it ensures a character moves the same distance per second on both 30 FPS and 144 FPS machines.",
  },
  {
    id: "game-development/final-quiz/q7",
    quiz: "final-quiz",
    lesson: "physics-colliders-and-parenting",
    section: "rigidbody2d-vs-collider2d",
    difficulty: 1,
    prompt: "True or False: Colliders are visible to the player during gameplay.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. Colliders are invisible during the game; Unity only draws their green outlines inside the Editor's Scene View.",
  },
  {
    id: "game-development/final-quiz/q8",
    quiz: "final-quiz",
    lesson: "physics-colliders-and-parenting",
    section: "normal-collision-vs-trigger",
    difficulty: 2,
    prompt: "A coin has a CircleCollider2D with Is Trigger enabled. Which 2D method runs when the rabbit overlaps it?",
    options: [
      { id: "a", text: "OnCollisionEnter2D(Collision2D col)" },
      { id: "b", text: "OnTriggerEnter(Collider other)" },
      { id: "c", text: "OnTriggerEnter2D(Collider2D other)" },
      { id: "d", text: "FixedUpdate()" },
    ],
    correctOptionId: "c",
    explanation:
      "OnTriggerEnter2D(Collider2D other) handles 2D trigger overlaps. OnCollisionEnter2D is for solid non-trigger collisions, and OnTriggerEnter(Collider) is for 3D colliders only.",
  },
  {
    id: "game-development/final-quiz/q9",
    quiz: "final-quiz",
    lesson: "animator-audio-and-camera",
    section: "animation-window-vs-animator-window",
    difficulty: 1,
    prompt: "True or False: The Animation window and the Animator window do the exact same job.",
    options: [
      { id: "a", text: "True" },
      { id: "b", text: "False" },
    ],
    correctOptionId: "b",
    explanation:
      "False. The Animation window creates or edits a single Animation Clip; the Animator window controls state transitions and parameters between multiple clips.",
  },
  {
    id: "game-development/final-quiz/q10",
    quiz: "final-quiz",
    lesson: "animator-audio-and-camera",
    section: "states-transitions-and-the-four-parameter-types",
    difficulty: 2,
    prompt: "Which Animator parameter type fires a one-time signal that automatically resets, making it ideal for starting a Jump?",
    options: [
      { id: "a", text: "Bool" },
      { id: "b", text: "Float" },
      { id: "c", text: "Int" },
      { id: "d", text: "Trigger" },
    ],
    correctOptionId: "d",
    explanation:
      "A Trigger parameter is a one-time signal activated with animator.SetTrigger(\"Jump\") that resets automatically once consumed by a transition.",
  },
  {
    id: "game-development/final-quiz/q11",
    quiz: "final-quiz",
    lesson: "animator-audio-and-camera",
    section: "smooth-camera-follow-in-lateupdate",
    difficulty: 2,
    prompt: "Where should CameraFollow.cs be attached, and which lifecycle method should it run in?",
    options: [
      { id: "a", text: "On the Rabbit, inside Update()" },
      { id: "b", text: "On the Main Camera, inside LateUpdate()" },
      { id: "c", text: "On GameManager, inside Start()" },
      { id: "d", text: "On GroundCheck, inside FixedUpdate()" },
    ],
    correctOptionId: "b",
    explanation:
      "CameraFollow belongs on the Main Camera (separate from RabbitMovement) and runs in LateUpdate() so the camera interpolates with Vector3.Lerp after the rabbit has already moved.",
  },
  {
    id: "game-development/final-quiz/q12",
    quiz: "final-quiz",
    lesson: "tags-layers-and-oop",
    section: "tag-vs-layer-vs-layermask",
    difficulty: 2,
    prompt: "Why does GroundCheck use a LayerMask in Physics2D.OverlapCircle(groundCheck.position, checkRadius, groundLayer)?",
    options: [
      { id: "a", text: "To change the color of the ground sprite" },
      { id: "b", text: "To check only the Ground layer and ignore coins, enemies, or the rabbit itself" },
      { id: "c", text: "To play the jump AudioClip" },
      { id: "d", text: "To sort UI elements inside a Canvas" },
    ],
    correctOptionId: "b",
    explanation:
      "LayerMask filters a physics query so it only tests selected layers (such as Ground), preventing the rabbit from mistaking a coin or its own collider for floor and jumping in mid-air.",
  },
  {
    id: "game-development/final-quiz/q13",
    quiz: "final-quiz",
    lesson: "tags-layers-and-oop",
    section: "object-collaboration-and-oop-in-unity",
    difficulty: 2,
    prompt: "In ScoreManager.cs, declaring `private int score = 0;` and modifying it only through `public void AddPoints(int points)` demonstrates which OOP concept?",
    options: [
      { id: "a", text: "Encapsulation" },
      { id: "b", text: "Polymorphism" },
      { id: "c", text: "Orthographic projection" },
      { id: "d", text: "Parenting" },
    ],
    correctOptionId: "a",
    explanation:
      "Encapsulation hides internal data (private score) and exposes controlled behavior (public AddPoints) so UI and sound always update together.",
  },
  {
    id: "game-development/final-quiz/q14",
    quiz: "final-quiz",
    lesson: "reading-and-debugging-scripts",
    section: "bug-2-nullreferenceexception-on-a-missing-reference",
    difficulty: 2,
    prompt: "Your script throws a NullReferenceException when accessing rb.linearVelocity. What is the most likely cause?",
    options: [
      { id: "a", text: "Gravity Scale is set to 0" },
      { id: "b", text: "rb was never assigned with GetComponent<Rigidbody2D>() or in the Inspector" },
      { id: "c", text: "The camera is Orthographic instead of Perspective" },
      { id: "d", text: "The Coin's Tag is not set to Ground" },
    ],
    correctOptionId: "b",
    explanation:
      "NullReferenceException occurs when code tries to use a component or object reference that is still null (unassigned in Start() or left empty in the Inspector).",
  },
  {
    id: "game-development/final-quiz/q15",
    quiz: "final-quiz",
    lesson: "from-2d-to-3d",
    section: "perspective-vs-orthographic-cameras-and-lighting",
    difficulty: 1,
    prompt: "How does a Perspective camera differ from an Orthographic camera?",
    options: [
      { id: "a", text: "Perspective cameras make distant objects appear smaller to create depth; Orthographic cameras keep apparent size constant" },
      { id: "b", text: "Orthographic cameras only work in 3D games" },
      { id: "c", text: "Perspective cameras cannot render shadows" },
      { id: "d", text: "There is no visual difference between them" },
    ],
    correctOptionId: "a",
    explanation:
      "Perspective cameras simulate real-world foreshortening (farther objects look smaller), which conveys 3D depth. Orthographic cameras ignore distance scaling for a flat look.",
  },
  {
    id: "game-development/final-quiz/q16",
    quiz: "final-quiz",
    lesson: "from-2d-to-3d",
    section: "rolling-a-3d-ball-with-fixedupdate-and-addforce",
    difficulty: 1,
    prompt: "Which two axes does a 3D ball use to roll across a flat horizontal Plane?",
    options: [
      { id: "a", text: "X and Y" },
      { id: "b", text: "Y and Z" },
      { id: "c", text: "X and Z" },
      { id: "d", text: "Only Y" },
    ],
    correctOptionId: "c",
    explanation:
      "On a flat 3D floor, X moves left/right and Z moves forward/backward, while Y represents vertical height (kept at 0 when rolling flat).",
  },
];

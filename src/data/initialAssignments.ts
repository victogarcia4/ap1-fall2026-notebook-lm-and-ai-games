import { Assignment, ExamCategory, Student, AIGameData } from '../types';
import { INITIAL_STUDENTS } from './students';
import { ALL_EXAM_SLOS } from './examSlos';

export const LOCAL_STORAGE_ASSIGNMENTS_KEY = 'ap1_notebooklm_assignments_v104';
export const LOCAL_STORAGE_GAMES_KEY = 'ap1_aigame_submissions_v104';
export const LOCAL_STORAGE_STUDENTS_KEY = 'ap1_students_list_v104';

export function generateInitialAssignments(): Assignment[] {
  const assignments: Assignment[] = [];
  const exams: ExamCategory[] = ['LE1', 'LE2', 'LE3', 'LE4', 'Final'];

  // Track the student index within each section so each section gets independent full coverage
  const sectionCounters: Record<string, number> = {};

  INITIAL_STUDENTS.forEach((student) => {
    const sec = student.section || 'General';
    if (sectionCounters[sec] === undefined) {
      sectionCounters[sec] = 0;
    }
    const studentSecIdx = sectionCounters[sec];
    sectionCounters[sec] += 1;

    exams.forEach((exam) => {
      const slos = ALL_EXAM_SLOS[exam];
      if (!slos || slos.length === 0) return;

      // Assign sequentially within section; wraps around if students in section > SLO count
      // This ensures full unique coverage within section, and equitable repetition across sections
      const sloIndex = studentSecIdx % slos.length;
      const slo = slos[sloIndex];

      const assignmentId = `${exam}-${student.id}`;

      // Sample submissions for showcase
      let status: Assignment['status'] = 'assigned';
      let notebookUrl: string | undefined = undefined;
      let notebookNotes: string | undefined = undefined;
      let gameUrl: string | undefined = undefined;
      let gameTitle: string | undefined = undefined;
      let grade: string | undefined = undefined;
      let feedback: string | undefined = undefined;

      // Pre-populate student submissions
      if (student.isInstructor) {
        status = 'reviewed';
        grade = '100 / 100 (Exemplar)';
        feedback = 'Master instructor exemplar. Audio deep-dive, video short storyboard, 8-slide presentation deck, 1-page infographic, and flashcard set complete.';
        if (exam === 'LE1') {
          notebookUrl = 'https://notebook.google.com/notebook/1c45a20c-218e-4fdb-a0d1-4516fcb55e8f';
          notebookNotes = 'Instructor Exemplar LE1: Underlying mechanisms in anatomy & physiology, homeostatic regulation, feedback loops, and anatomical organization.';
        } else if (exam === 'LE2') {
          notebookUrl = 'https://notebook.google.com/notebook/0be32e60-26c8-46e2-a2df-01f6de2e14d7';
          notebookNotes = 'Instructor Exemplar LE2: Cellular metabolism, anabolism and catabolism, energy pathways, and biological tissue histology.';
        } else if (exam === 'LE3') {
          notebookUrl = 'https://notebook.google.com/notebook/2f4eabd4-9069-464d-89cb-afee95a331e9';
          notebookNotes = 'Instructor Exemplar LE3: Skeletal system functions, mineral homeostasis, bone tissue mechanics, and articulation classifications.';
        } else if (exam === 'LE4') {
          notebookUrl = 'https://notebook.google.com/notebook/1b2da9be-b556-4928-9dac-a6930094acc2';
          notebookNotes = 'Instructor Exemplar LE4: Nervous system functional divisions, neuroglial cells, action potential dynamics, and synaptic transmission.';
        } else if (exam === 'Final') {
          gameUrl = 'https://homeosync-anatomy-physiology-game.ai.studio';
          gameTitle = 'HomeoSync - Anatomy & Physiology Game';
        }
      } else if (student.id === 'XXX6309') { // A. M. A. (Section 1501)
        status = 'submitted';
        if (exam === 'LE1') {
          notebookUrl = 'https://notebook.google.com/notebook/c6445f28-560c-4d4b-9c50-c41afafbf1a0';
          notebookNotes = 'Describe the human body in anatomical position and apply directional terms correctly.';
        } else if (exam === 'LE2') {
          notebookUrl = 'https://notebook.google.com/notebook/aea5499e-89f8-417d-83ac-af75d4895cda';
          notebookNotes = 'Compare and contrast anabolism and catabolism in cellular metabolism.';
        } else if (exam === 'LE3') {
          notebookUrl = 'https://notebook.google.com/notebook/15199c26-3d34-433b-9426-0ca172c1f433';
          notebookNotes = 'Describe the major functions of the skeletal system (support, protection, movement assistance, mineral homeostasis, blood cell production, triglyceride storage).';
        } else if (exam === 'LE4') {
          notebookUrl = 'https://notebook.google.com/notebook/0418147b-1ccb-4b4b-8fe7-03fa6314be04';
          notebookNotes = 'Describe the general functions (sensory, integrative, motor) and structural/functional divisions of the nervous system (CNS, PNS, SNS, ANS, ENS).';
        } else {
          notebookUrl = 'https://notebooklm.google.com/notebook/alexa-ap1-submission';
          notebookNotes = 'Completed all 5 assets: Audio deep-dive, 60s video short script, slide deck, infographic map, and flashcard set.';
        }
        if (exam === 'Final') {
          gameUrl = 'https://aistudio.google.com/game/alexa-cell-division-arcade';
          gameTitle = 'Cell Division & Mitosis Arcade Quest';
        }
      } else if (student.id === 'XXX0060') { // C. E. C. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ce76579d-98a9-47a4-b0cb-d7b052f4c54a';
          notebookNotes = 'Delivered LE1 NotebookLM: Homeostatic Mechanisms, feedback loops, and anatomical regulation. Includes audio deep-dive, summary deck, and study flashcards.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c409ba9d-2574-4bce-9ee9-61645e05235f';
          notebookNotes = 'Explain how carbohydrates, lipids, and proteins are utilized in metabolic energy pathways.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/1389780e-7789-40e6-8e88-dfa9f40bec16';
          notebookNotes = 'Compare and contrast intramembranous ossification and endochondral (intracartilaginous) bone formation.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9b905cc8-8128-46ba-ad2c-e6f3e2b327d4';
          notebookNotes = 'Distinguish between the anatomical composition and arrangement of white matter and gray matter in the nervous system.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/44115d52-f410-474b-a899-166bb751cbf8?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'CalciBalance: Calcium Homeostasis & Organ Regulation Lab';
        }
      } else if (student.id === 'XXX1338') { // X. L. B. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d42d6729-e808-4222-9178-ed44b9e7d6d2?pli=1';
          notebookNotes = 'Identify and define anatomical planes (sagittal, coronal, transverse) and major body cavities.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/97c95ce1-6a11-4440-a955-5351ff71f36b';
          notebookNotes = 'Explain the central role of ATP in coupled metabolic reactions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/3c5a1dc0-d574-4c8a-82e3-76965107f4a9';
          notebookNotes = 'Identify and describe the structural components of a long bone (diaphysis, epiphyses, metaphyses, articular cartilage, periosteum, endosteum, medullary cavity).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/fba34b5a-f52a-45e5-870e-0b719761ec10';
          notebookNotes = 'Describe the anatomy of a multipolar neuron (cell body/soma, dendrites, axon, axon hillock, initial segment, synaptic end bulbs).';
        }
      } else if (student.id === 'XXX5782') { // D. A. C. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/5dd058b0-aee4-429c-ab4d-4027765bbf0b';
          notebookNotes = 'Levels of Structural Organization in the Human Organism.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b3b9d6d4-584f-4730-bdf2-bdb67ccf4f2c';
          notebookNotes = 'Cellular Respiration Phases: Glycolysis, Krebs Cycle & Oxidative Phosphorylation.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/96ad144a-fd00-4e0b-b23c-5dc46908a58d';
          notebookNotes = 'Identify the microscopic structure of compact bone (osteons, concentric lamellae, central canal, canaliculi, lacunae) and spongy bone (trabeculae).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/eaa62c4a-3327-4afe-8931-3c2656643687';
          notebookNotes = 'Neuroglial cells of the CNS and PNS.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/7f603830-1bbb-4c05-b037-6d6cd59d8801?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'Tissue Architect: Integumentary & Musculoskeletal Systems';
        }
      } else if (student.id === 'XXX8264') { // Y. M. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f9859a64-5bb0-4505-8126-b55eba2780d6';
          notebookNotes = 'Acid, Base, Buffer, and the Biological pH scale.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/96ef6c54-ba83-43ee-87d6-283814e3e09c';
          notebookNotes = 'Muscle Tissue Types: Skeletal, Cardiac, and Smooth muscle histology and physiology.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d9e595f7-3cd3-465f-95b0-8bb26e8afd71';
          notebookNotes = 'Joint Structural Classification: Fibrous, Cartilaginous, and Synovial joints.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/09dde92a-2de7-4d64-bc17-152e5153f3f0';
          notebookNotes = 'Major classes of neurotransmitters and synaptic transmission.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/e8eeda31-8181-4152-a9a6-6d8447d31162?fullscreenApplet=true';
          gameTitle = 'Homeostasis Unifier: Human Physiology Systems Quest';
        }
      } else if (student.id === 'XXX8698') { // N. A. S. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2fcc3997-99d8-4a26-bcf8-c191f2590304';
          notebookNotes = 'Plasma membrane chemical composition and fluid mosaic model.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/82978b28-56c6-4698-8408-5b4d12efa61e';
          notebookNotes = 'Integumentary system general functions and physiological defense.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/8750c319-86d6-41a3-9134-9e18e6d4cb92';
          notebookNotes = 'Predict the pathophysiological changes and consequences of joint disorders such as osteoarthritis and rheumatoid arthritis.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/43ceb93e-f9d0-4271-8839-f1f71a769e17';
          notebookNotes = 'Describe the structural and functional components of a somatic reflex arc and differentiate monosynaptic and polysynaptic reflexes.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://ai.studio/apps/44019fff-b160-4b75-8332-b15d3f0fb4cb?fullscreenApplet=true';
          gameTitle = 'ArthroLogic: Joint Mechanics & Pathology Game';
        }
      } else if (student.id === 'XXX8338') { // Y. V. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/01878a79-c44c-475f-b9bb-f07db69b300c';
          notebookNotes = 'Cellular organelle structure and metabolic function.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d119c84c-92e6-4045-9fdb-589d08b36929';
          notebookNotes = 'Papillary and reticular layers of the dermis.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/e3f9c697-3f97-4624-b270-bc8b5fcbb182';
          notebookNotes = 'Microscopic components within a skeletal muscle fiber.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/244ad57a-3747-4b08-82fc-bb2a6ddd6499?pli=1';
          notebookNotes = 'Distinguish between the sympathetic and parasympathetic divisions of the autonomic nervous system in structural origin, pathway lengths, and bodily functions.';
        }
      } else if (student.id === 'XXX5971') { // A. A. M. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/14a78504-72bc-4513-a719-095c983e3db7';
          notebookNotes = 'Building blocks, structural classes, and biological roles of biomolecules.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2976c311-82d0-4942-8f8f-cf0eb278eade';
          notebookNotes = 'Nervous system general characteristics and neurohistology.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/155d2e8e-610d-460c-8f7d-c988417b90ae';
          notebookNotes = 'Functional classification of joints: Synarthroses, Amphiarthroses, and Diarthroses.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/bf72876a-0b4a-41c4-8ba0-1cb734e2f15c?authuser=1';
          notebookNotes = 'Meninges coverings: Dura mater, arachnoid mater, and pia mater.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/c5a47a51-e518-4e7f-a110-6e899c6da94e?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'BioFoundations: Chemical & Cellular Tissue Physiology';
        }
      } else if (student.id === 'XXX3232') { // J. R. T. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f57f69ba-bf00-4001-8c23-422ce53752dc';
          notebookNotes = 'Vesicular transport mechanisms: phagocytosis, pinocytosis, and receptor-mediated endocytosis.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6a3b9f33-1941-4718-96d0-e958fe4f294e';
          notebookNotes = 'Factors that influence skin pigmentation and epidermal physiology.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/1e085193-7573-41c1-a57a-1c802c2784e1';
          notebookNotes = 'Organization of skeletal muscle from deep fascia to myofibril.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/580911d5-d42a-4f29-bce3-7f6ecf8da6c4';
          notebookNotes = 'Explain how spinal nerves are formed, named, and organized into principal nerve plexuses (cervical, brachial, lumbar, sacral).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/80622894-1040-46af-b376-6778cdfe8de3?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'NeuroPathways: Somatic & Autonomic Nervous Systems Quest';
        }
      } else if (student.id === 'XXX9974') { // J. P. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/63ec6481-b10c-4ae5-aebd-3840dd98b112';
          notebookNotes = 'Biochemistry of lipids: triglycerides, phospholipids, steroids, and eicosanoids.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/82978b28-56c6-4698-8408-5b4d12efa61e';
          notebookNotes = 'Structure, locations, and functions of mucous, serous, cutaneous, and synovial membranes.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/dff61fd1-f56e-4253-aa39-4e9d4883f126';
          notebookNotes = 'Relationship between joint anatomical structure and functional movement.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/05010716-f823-4fe8-9ec9-9db993a6a1f1?authuser=1';
          notebookNotes = 'Formation, circulation, and homeostatic functions of cerebrospinal fluid (CSF).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/b4ddbcb9-302e-4289-b110-2910c48b67ff?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'Metabolic Bioenergetics & Respiration Arena';
        }
      } else if (student.id === 'XXX9253') { // C. B. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ac83f241-7af3-48aa-9d8f-4e23b3fceb13';
          notebookNotes = 'List and describe the location of major anatomical regions and abdominopelvic quadrants.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/eec0bcfb-04ba-4acc-8df9-cbc461855202';
          notebookNotes = 'Metabolic pathway regulation, allosteric control, and rate-limiting enzymes.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d282bee6-01e7-4c4e-a22f-9be414365da4';
          notebookNotes = 'Cellular and extracellular matrix components of bone tissue (osteoprogenitor cells, osteoblasts, osteocytes, osteoclasts).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b4f37aa0-befc-4d1f-b7f5-8a01e4145299';
          notebookNotes = 'Structural classification of neurons: multipolar, bipolar, unipolar, and anaxonic.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/c756a7e3-ac3b-454a-9cf3-1600c6c76bc8?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'Metabolic Pathways & Physiological Demands Game';
        }
      } else if (student.id === 'XXX1580') { // A. D. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a8d9f660-4ef1-4ebe-837d-23ace1b9aef2';
          notebookNotes = 'Define the law of mass balance and relate it to physiological homeostasis.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/acc3ac92-9f99-4fb7-9987-b84f7218c5e3';
          notebookNotes = 'Name the types of epithelium (simple/stratified squamous, cuboidal, columnar, pseudostratified, transitional) and identify organs where each is found.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2f9db039-6be5-47ed-af7c-1a700bb3323c';
          notebookNotes = 'Explain the sequential steps involved in bone fracture repair (hematoma, fibrocartilaginous callus, bony callus, bone remodeling).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/8d8c6c32-0e06-44f6-8683-f66119b2b4b2';
          notebookNotes = 'Explain the ionic basis and phases of an action potential (depolarization, repolarization, hyperpolarization, absolute and relative refractory periods).';
        }
      } else if (student.id === 'XXX9119') { // D. Y. D. (Section 1501)
        if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a0ff1896-3301-4a2f-895d-7054f883879e';
          notebookNotes = 'Carbohydrate, lipid, and protein utilization in metabolic energy pathways.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f7ccec1d-134f-4488-9956-395c6b5cc0c1';
          notebookNotes = 'Intramembranous vs. Endochondral ossification bone formation comparison.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/108e48ba-04e6-417c-a7f4-85b1a2bfd985';
          notebookNotes = 'Distinguish between the anatomical composition and arrangement of white matter and gray matter in the nervous system.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/fef0cbcd-a562-4c8c-b6a3-8955043bd4c2?showAssistant=true&showPreview=true';
          gameTitle = 'Calcium Equilibrium: A&P Homeostasis Game';
        }
      } else if (student.id === 'XXX6640') { // E. Q. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/acf49af3-8e45-48aa-90de-a9182daa03d7';
          notebookNotes = 'Physiologically important properties of water: solvency, thermal stability, reactivity, and lubrication.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b444d030-f8cd-4449-92b4-8e648c7f1f79';
          notebookNotes = 'Classify connective tissues (embryonic, loose, dense, cartilage, bone, blood) with their locations and functions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c0921b6a-1994-419a-a79a-3645e5fc56b4';
          notebookNotes = 'Identify major bones and anatomical landmarks of the appendicular skeleton (pectoral girdle, upper limbs, pelvic girdle, lower limbs).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6cd56945-3a43-48ad-824d-aac39187c6be';
          notebookNotes = 'Distinguish between excitatory postsynaptic potentials (EPSPs) and inhibitory postsynaptic potentials (IPSPs), and explain temporal and spatial summation.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/30b1416f-8af8-4004-b4c1-451ac30b23da?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'AquaPhysio';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "AquaPhysio" — interactive water physiology game covering solvency, thermal stability, chemical reactivity, and lubrication across human body systems.';
        }
      } else if (student.id === 'XXX3449') { // H. W. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d8750931-4dbc-483a-b9d2-c8bb7e71376f';
          notebookNotes = 'Phases of the cell cycle: Interphase (G1, S, G2) and M phase (Mitosis and Cytokinesis).';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/64836699-8619-4b3b-a178-56c2bd9882d1';
          notebookNotes = 'Thermoregulation and water conservation via integumentary dermal blood flow and sweat mechanisms.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c2bf31ab-2eb4-49a2-81a0-9f9aebf91830';
          notebookNotes = 'Structural components of the neuromuscular junction (NMJ) and synaptic transmission in muscle action potentials.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/142803a8-f81f-4ec0-99dd-95b521684958';
          notebookNotes = 'Differentiate between general (somatic and visceral) senses and special senses (vision, hearing, equilibrium, olfaction, gustation).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://homeosync-a-p-i-homeostasis-synthesis-game.ai.studio/';
          gameTitle = 'HomeoSync v1.0: Cybernetic Homeostasis & Cross-System Synthesis';
        }
      } else if (student.id === 'XXX4134') { // A. A. G. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ada491dd-74c1-4603-9789-6184106d1a25';
          notebookNotes = 'Define the law of mass balance and relate it to physiological homeostasis.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/5ffc0a6d-3f32-4123-a831-9324bd5e7fb3';
          notebookNotes = 'Name the types of epithelium (simple/stratified squamous, cuboidal, columnar, pseudostratified, transitional) and identify organs where each is found.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9d00140d-1458-4249-a3d2-5a6537c96c6a';
          notebookNotes = 'Explain the sequential steps involved in bone fracture repair (hematoma, fibrocartilaginous callus, bony callus, bone remodeling).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/5920ce93-5e30-4574-ba85-462f3774b9b1';
          notebookNotes = 'Explain the ionic basis and phases of an action potential (depolarization, repolarization, hyperpolarization, absolute and relative refractory periods).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/46bccaf7-5161-423f-9aee-470ca1716af7?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'PhysioHero: Action Potential Pathway Challenge';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "PhysioHero: Action Potential Pathway Challenge" — interactive neurophysiology game tracing action potential generation, propagation, and synaptic transmission from sensory receptor to motor response.';
        }
      } else if (student.id === 'XXX4555') { // M. P. R. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/69e840e0-67dd-4efe-9add-01303449dffd';
          notebookNotes = 'Explain the four levels of protein structure (primary, secondary, tertiary, quaternary) and the consequences of denaturation.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d47467e3-f35d-476b-a2fc-1150a605e06c';
          notebookNotes = 'Compare and contrast intercellular junctions: tight junctions, desmosomes, and gap junctions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/5d2650a3-3431-44d1-adf2-ced4ca5c798e';
          notebookNotes = 'Identify and describe the major structural components of a typical synovial joint (articular capsule, synovial fluid, ligaments, articular discs, bursae).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/cd828f92-0b6e-4cbc-aacd-e11c163f46c2?original_referer=https:%2F%2Fnotebook.google.com%23';
          notebookNotes = 'Describe the structural organization, anatomical landmarks, and functions of the four major brain regions (cerebrum, diencephalon, brainstem, cerebellum).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/5ed18507-22ed-463a-b7f4-6b67a2e8498c?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'Tissue Matrix: Integumentary & Musculoskeletal A&P Game';
        }
      } else if (student.id === 'XXX9964') { // C. S. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/8636de56-7548-41db-86b5-a17039252e7d';
          notebookNotes = 'Explain the phases of the cell cycle (Interphase: G1, S, G2, and M phase).';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/19e3e3d4-70e7-4b19-af3d-eb162b0de07d';
          notebookNotes = 'Explain how the integumentary system participates in thermoregulation through dermal blood flow and sweating.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/37f10c22-4edb-47df-8331-f06adce300fa';
          notebookNotes = 'Interpret a graph of tension vs. stimulus intensity and explain motor unit recruitment and the size principle.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/0f1eba93-ea89-4dd7-9c21-6adf322bbeef';
          notebookNotes = 'Differentiate between general (somatic and visceral) senses and special senses (vision, hearing, equilibrium, olfaction, gustation).';
        }
      } else if (student.id === 'XXX2888') { // K. C. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/08d433f3-45c7-40c0-9d3a-3a86da225d55';
          notebookNotes = 'Compare and contrast positive and negative feedback mechanisms, providing physiological examples of each.';
        }
      } else if (student.id === 'XXX9456') { // D. A. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9c8164ba-b12d-4f40-95f9-ae0abb37c890';
          notebookNotes = 'Describe the human body in anatomical position and apply directional terms correctly.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/93ef6852-3945-45af-bbd7-2c10fc9713de';
          notebookNotes = 'Compare and contrast anabolism and catabolism in cellular metabolism.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/3b371091-d3a0-447d-9deb-b589d15dfd6c';
          notebookNotes = 'Describe the major functions of the skeletal system (support, protection, movement assistance, mineral homeostasis, blood cell production, triglyceride storage).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6f64e359-bd56-4869-bdcf-493c68c409b3';
          notebookNotes = 'Describe the general functions (sensory, integrative, motor) and structural/functional divisions of the nervous system (CNS, PNS, SNS, ANS, ENS).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/6e9334d9-760a-4662-8bf4-811dd7cad3dc?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'Pulse Lab';
          grade = '100 / 100 (Extra Credit)';
        }
      } else if (student.id === 'XXX9701') { // L. A. B. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f8693d47-c0a8-4eca-9595-e290499175ed';
          notebookNotes = 'Describe the major levels of structural organization in the human organism from chemical to organismal.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/817512cb-a5d6-4e16-9f6f-00b2bc27a5c9';
          notebookNotes = 'Explain the phases of cellular respiration: glycolysis, the citric acid cycle (Krebs cycle), and oxidative phosphorylation.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/0f2333a3-e443-4b6f-b9a1-bace96c8eb1e';
          notebookNotes = 'Identify the microscopic structure of compact bone (osteons, concentric lamellae, central canal, canaliculi, lacunae) and spongy bone (trabeculae).';
        }
      } else if (student.id === 'XXX8028') { // M. T. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c248316c-cf68-41b2-a446-93e7e8b40e26';
          notebookNotes = 'Compare and contrast lipids (triglycerides, phospholipids, steroids) in molecular structure and cellular roles.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/e1932bd2-3b70-40cc-b4f8-197fc0bd0154';
          notebookNotes = 'Describe the structure, locations, and functions of mucous, serous, cutaneous, and synovial membranes.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/96eeebc8-0f4a-4278-848d-2b8fc688834f';
          notebookNotes = 'Explain the relationship between the anatomical and functional classifications of joints.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/496d65bd-59bd-4f74-8fce-8689802e04d1';
          notebookNotes = 'Discuss the formation, circulation, and functions of cerebrospinal fluid (CSF) through the ventricular system and subarachnoid space.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/3051a604-b1f4-49d9-827d-144b917e9183?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'CardioQuest: A&P Heart Flow & Hemodynamics';
        }
      } else if (student.id === 'XXX0817') { // K. C. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/68b8850d-ede6-4f6b-a28a-e33e820074b9';
          notebookNotes = 'List the organ systems of the human body and summarize their primary functions.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/199c1565-1716-415e-83c2-2684df6e9366';
          notebookNotes = 'Describe the anaerobic pathway of lactic acid fermentation and compare its energy yield to aerobic respiration.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/fbcdb247-6151-47f1-ba69-5df0ffb9d573';
          notebookNotes = 'Describe how the location and distribution of red and yellow bone marrow varies across a lifetime.';
        }
      } else if (student.id === 'XXX7055') { // B. E. G. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b55387e1-7153-46d3-9a1a-0d6028ea1ce2';
          notebookNotes = 'Define acid, base, buffer, and interpret the pH scale with respect to hydrogen ion concentration.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c98bda8d-6994-4ea3-abf3-03aa33d6b31a';
          notebookNotes = 'Distinguish among the three types of muscle tissue (skeletal, cardiac, smooth) with respect to histology, location, and control.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/119c7e1b-aff2-456d-ad90-c2e3956d726f';
          notebookNotes = 'List major classes of neurotransmitters (acetylcholine, amino acids, monoamines, neuropeptides, gases) and describe their primary mechanisms.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/908cef3a-e588-4668-a426-73b369b1f632?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'Nexus A&P: Homeostasis Master Game';
        }
      } else if (student.id === 'XXX2513') { // S. L. S. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b9a47789-af3b-46f7-a281-1a18f033e623';
          notebookNotes = 'Describe the building blocks, structural classes, and biological functions of carbohydrates.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/4f4305da-2bf8-4b06-af55-1877b7e1c28e';
          notebookNotes = 'Describe the general characteristics, cellular composition (neurons and neuroglia), and functions of nervous tissue.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/62f19839-61b2-4204-9b82-d08780ab0e1b';
          notebookNotes = 'Describe the functional classification of joints based on movement: synarthroses, amphiarthroses, and diarthroses.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/857f41f0-3527-4568-b8c2-b118b07a42ee';
          notebookNotes = 'Describe the coverings (meninges: dura mater, arachnoid mater, pia mater) and spaces surrounding the brain and spinal cord.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/22d86fa8-8b7f-4176-8ed5-079f5e838e72?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'BioFoundation: Cellular to Tissue A&P Game';
        }
      } else if (student.id === 'XXX9206') { // J. L. (Section 1201)
        if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a4a123dd-4f57-4669-84fd-be4a4ebcde97';
          notebookNotes = 'Detail the countercurrent multiplier and urea trapping mechanisms forming concentrated urine under ADH.';
        }
      } else if (student.id === 'XXX6008') { // G. E. D. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b435e5b4-145a-4ad6-bd03-360699d3fa15';
          notebookNotes = 'Explain why negative feedback is the predominant homeostatic regulatory mechanism in the body.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/eab776e0-3414-443a-ada1-a6c93b0a6659';
          notebookNotes = 'Describe the general characteristics and structural classification of epithelial tissues.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6183753c-d0cc-4be1-b132-c081deac4502';
          notebookNotes = 'Explain the roles of parathyroid hormone (PTH), calcitriol, and calcitonin in plasma calcium regulation and bone remodeling.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6e0a9e93-5f9e-4a1d-bfb7-c59ebf6c00d0';
          notebookNotes = 'Compare and contrast graded potentials and action potentials in amplitude, duration, propagation, and channels involved.';
        }
      } else if (student.id === 'XXX6820') { // Q. J. G. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/dcf3c8ab-5590-4e22-8a7a-80a9d0eec93d';
          notebookNotes = 'Compare and contrast positive and negative feedback mechanisms, providing physiological examples of each.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/449cb85b-19a9-4ec1-a784-c6455f079b4c';
          notebookNotes = 'List the four major tissue types in the body (epithelial, connective, muscle, nervous) and indicate their primary locations and functions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/42d23005-76f1-4998-9f75-8eeba505bd85';
          notebookNotes = 'Compare and contrast interstitial (lengthwise) and appositional (width) bone growth.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9fcfd0b1-74bd-4b7c-89b4-c94f355f6d05';
          notebookNotes = 'Explain how the resting membrane potential (RMP) is established and maintained across neuronal membranes.';
        }
      } else if (student.id === 'XXX8723') { // L. R. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/25a66ee8-8db7-47ff-87e5-8b98affd6a8c';
          notebookNotes = 'Describe the structure and functions of nucleic acids (DNA and RNA) and the role of ATP as the cellular energy currency.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/809311e1-c944-4b9c-86ed-28b6a1929966';
          notebookNotes = 'List the components of the integumentary system and the subcutaneous layer (hypodermis).';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/24872f45-2544-4d32-acb4-fa517c3df70d';
          notebookNotes = 'Define the movements that occur at synovial joints (flexion, extension, hyperextension, abduction, adduction, circumduction, rotation, supination, pronation, inversion, eversion).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/97310ab7-b266-42e2-b781-b0381d9dfefc';
          notebookNotes = 'Explain the functions of the limbic system in emotion and memory, and the reticular activating system (RAS) in consciousness and arousal.';
        }
      } else if (student.id === 'XXX8157') { // T. D. L. C. R. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/60553a35-8d34-4ec0-96cb-5cf9e401111b';
          notebookNotes = 'Describe the chemical composition and fluid mosaic model of the plasma membrane.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a468e9fb-a309-4d0e-b552-44fed8803692';
          notebookNotes = 'Describe the general functions of the integument (protection, thermoregulation, sensory reception, excretion, vitamin D synthesis).';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/180555d3-a619-4fec-8bbc-92879726e987';
          notebookNotes = 'Predict the pathophysiological changes and consequences of joint disorders such as osteoarthritis and rheumatoid arthritis.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/202effd3-58c8-47e5-a4e1-a7f8893339d3';
          notebookNotes = 'Describe the cross-sectional anatomy of the spinal cord (anterior/posterior/lateral horns, funiculi, central canal) and its major ascending and descending tracts.';
        }
      } else if (student.id === 'XXX0234') { // R. F. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/4c335af4-a1cf-48a7-9a08-816ae55b4644?authuser=1';
          notebookNotes = 'Explain the mechanisms of covalent, ionic, and hydrogen chemical bonds with biological examples (flashcards generated from selected sources).';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f9be872c-95cb-4081-a592-5a8c2696a27c';
          notebookNotes = 'Describe the structural components common to all connective tissues: cells, ground substance, and protein fibers.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f14bc456-66ba-4cc9-9612-09dd93142fa3';
          notebookNotes = 'Identify major bones and anatomical landmarks of the axial skeleton (skull, vertebral column, thoracic cage).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/3d3b1e79-a669-443a-91d8-b7266f35b5c6';
          notebookNotes = 'Explain how chemical synaptic transmission occurs from presynaptic action potential to neurotransmitter release and postsynaptic response.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/9322ad13-65a6-4d04-899f-ef97beca9f9f?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'The Synapse Mission';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "The Synapse Mission" — interactive neurophysiology game covering chemical synaptic transmission from presynaptic action potential to neurotransmitter release and postsynaptic response.';
        }
      } else if (student.id === 'XXX1930') { // A. N. G. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/225ddc70-59e8-4ec7-aa7f-24b3534ecf8d';
          notebookNotes = 'Describe the physiologically important properties of water (solvency, thermal stability, reactivity, lubrication).';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/8248a8c7-ddc7-4b2d-92de-6ac6cbc364f1';
          notebookNotes = 'Classify connective tissues (embryonic, loose, dense, cartilage, bone, blood) with their locations and functions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/0c78b773-d1d5-4cac-9e0b-3afff2fc2663';
          notebookNotes = 'Identify major bones and anatomical landmarks of the appendicular skeleton (pectoral girdle, upper limbs, pelvic girdle, lower limbs).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d603a41e-4947-4042-87e7-1b34dd0d5e05';
          notebookNotes = 'Distinguish between excitatory postsynaptic potentials (EPSPs) and inhibitory postsynaptic potentials (IPSPs), and explain temporal and spatial summation.';
        }
      } else if (student.id === 'XXX8782') { // Y. C. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b1b8dfd1-3c40-412d-ac52-ce0cf1d6554c';
          notebookNotes = 'Describe the major levels of structural organization in the human organism from chemical to organismal.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b49cc652-2df6-4109-96db-256d9f753ed4';
          notebookNotes = 'Explain the phases of cellular respiration: glycolysis, the citric acid cycle (Krebs cycle), and oxidative phosphorylation.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/eebfd954-731a-4804-8ccd-1685a9a6e1bc';
          notebookNotes = 'Identify the microscopic structure of compact bone (osteons, concentric lamellae, central canal, canaliculi, lacunae) and spongy bone (trabeculae).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ca84aee4-a41f-4b35-8c82-17c47f88c66f';
          notebookNotes = 'Compare and contrast neuroglial cells in the CNS (astrocytes, oligodendrocytes, microglia, ependymal cells) and PNS (Schwann cells, satellite cells).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/6a29bb9e-50d9-4e28-bd83-5ee1b22881ae?fullscreenApplet=true';
          gameTitle = 'Tissue Architect: A&P Histology Quest';
        }
      } else if (student.id === 'XXX7626') { // W. T. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b1e84672-d7ca-4eed-84b3-f1806900857a';
          notebookNotes = 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/19373a08-9468-47a1-b124-7f5499a89c62';
          notebookNotes = 'Describe the cellular processes of growth and keratinization in the epidermis.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a3e831c7-816b-42bc-a2df-1f64f3ae0b60';
          notebookNotes = 'Compare and contrast the structure, location, histology, and control of skeletal, cardiac, and smooth muscle tissue.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a50403d2-a5fa-4243-bfdf-71ee5490f8fd';
          notebookNotes = 'Identify the 12 pairs of cranial nerves by Roman numeral and name, classifying their functional fiber types (sensory, motor, mixed) and major actions.';
        }
      } else if (student.id === 'XXX1836') { // Z. S. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2d6c53ea-ef1b-473c-bcaf-e517688c7f27';
          notebookNotes = 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/576a97c0-a9ac-4da1-b0a3-5f4e75ad50d9';
          notebookNotes = 'Describe the cellular processes of growth and keratinization in the epidermis.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/0e346ce4-d2f7-43ef-8d6e-6b41ab4bf6c1';
          notebookNotes = 'Compare and contrast the structure, location, histology, and control of skeletal, cardiac, and smooth muscle tissue.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2d6c53ea-ef1b-473c-bcaf-e517688c7f27';
          notebookNotes = 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/6c2c6d3c-510d-4e07-bbb5-14c22ba608bc?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'Action Potential Odyssey: The Neural Reflex Arc';
        }
      } else if (student.id === 'XXX2796') { // A. A. W. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6ffaf8c8-3cdc-4462-8291-1c0ff2186385';
          notebookNotes = 'Explain the four levels of protein structure (primary, secondary, tertiary, quaternary) and the consequences of denaturation.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d8f8ef0b-952c-486b-8df5-e8c02607a6bd';
          notebookNotes = 'Compare and contrast intercellular junctions: tight junctions, desmosomes, and gap junctions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/302e75e7-8e29-4cb5-ab26-62754d4876b0';
          notebookNotes = 'Identify and describe the major structural components of a typical synovial joint (articular capsule, synovial fluid, ligaments, articular discs, bursae).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/1c26b944-0c01-4b8e-8ab1-5407d7a8f211';
          notebookNotes = 'Examine CNS and PNS divisions, brain structures, meninges, CSF circulation, spinal cord tracts, reflex arcs, and autonomic pathways.';
        }
      } else if (student.id === 'XXX8925') { // D. D. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c4c0d7c1-3b35-42a9-b08b-e9063852e497';
          notebookNotes = 'Compare and contrast positive and negative feedback mechanisms, providing physiological examples of each.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/52063ebd-c94d-4ed6-a743-d7228d18dad6';
          notebookNotes = 'List the four major tissue types in the body (epithelial, connective, muscle, nervous) and indicate their primary locations and functions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/082bb3a3-838d-47e9-95e7-d98ddf33dd96';
          notebookNotes = 'Compare and contrast interstitial (lengthwise) and appositional (width) bone growth.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/0b351291-4595-45c8-ba17-c4d9344f8302';
          notebookNotes = 'Explain how the resting membrane potential (RMP) is established and maintained across neuronal membranes.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/2b752bc4-dc58-4693-b4ae-3502f55c9bc5?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'PhysioHero: Ancient Joints';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "PhysioHero: Ancient Joints" — interactive Chapter 8 arthrology challenge exploring fibrous, cartilaginous, and synovial joint structure, mobility-stability tradeoffs, and joint pathology.';
        }
      } else if (student.id === 'XXX5519') { // D. M. C. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b71ba69e-6564-457f-9cf3-9e348c8f0ef1';
          notebookNotes = 'List the organ systems of the human body and summarize their primary functions.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/7c6fb33d-25bd-4ef1-a2cf-d7603ec24790';
          notebookNotes = 'Describe the anaerobic pathway of lactic acid fermentation and compare its energy yield to aerobic respiration.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9e4f1252-be03-4c2b-a967-b7478562dd87';
          notebookNotes = 'Describe how the location and distribution of red and yellow bone marrow varies across a lifetime.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ab5d2058-8764-46a1-bd9e-216286220819';
          notebookNotes = 'Describe the structure and functions of myelin, the neurilemma, and nodes of Ranvier.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://homeolab-integumentary-homeostasis.ai.studio/';
          gameTitle = 'HomeoLab: Integumentary Homeostasis';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "HomeoLab: Integumentary Homeostasis" — interactive physiology challenge exploring how the integumentary system integrates with the nervous, circulatory, and skeletal systems to maintain systemic homeostasis.';
        }
      } else if (student.id === 'XXX7808') { // K. S. T. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/0d8e48cd-33cf-49bb-bf05-0ba930959218?pli=1';
          notebookNotes = 'Define the genetic code, transcription, and translation, detailing how genetic information directs protein synthesis.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ba86f672-0882-4113-94e7-154b8994a09d?original_referer=https:%2F%2Fmyaccount.google.com%23';
          notebookNotes = 'Explain the central role of ATP in coupled metabolic reactions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/5f6e2393-faac-40f9-bd03-ca565a0a3430';
          notebookNotes = 'Interpret graphs of tension vs. stimulus frequency and explain treppe, wave summation, incomplete tetanus, and complete tetanus.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/141719a3-41f6-4dda-aa88-8433706a6c48';
          notebookNotes = 'Describe the somatic receptors associated with touch, pressure, vibration, temperature, pain, and proprioception.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/aaf819ff-bcc8-4bc6-840d-fbcb43daa183?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'Code of Life: The Protein Synthesis Engine';
        }
      } else if (student.id === 'XXX8219') { // A. D. L. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b729a57d-eb6d-47bf-81ba-316f9478e5a9';
          notebookNotes = 'Explain the four levels of protein structure (primary, secondary, tertiary, quaternary) and the consequences of denaturation.';
        }
      } else if (student.id === 'XXX1045') { // J. O. M. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/1c0be0f5-c6e6-4a17-b33c-8b64d7577626?authuser=1';
          notebookNotes = 'Compare and contrast simple diffusion, facilitated diffusion, osmosis, and active transport mechanisms.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/bc04cd3d-ce12-470e-b027-ab05611a73c4';
          notebookNotes = 'Identify and describe the layers of the epidermis, noting differences in thin versus thick skin (stratum basale to stratum corneum).';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9e28669d-881f-4fdc-97af-596a5296adab';
          notebookNotes = 'Describe the major functions of muscle tissue (producing body movements, stabilizing posture, storing and moving substances, thermogenesis).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/d4ae1eea-61a7-4336-b84c-e3d633d5a87b';
          notebookNotes = 'Describe the structural and functional components of a somatic reflex arc and differentiate monosynaptic and polysynaptic reflexes.';
        }
      } else if (student.id === 'XXX4589') { // C. K. B. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/42074515-7c4e-48f8-a232-d15a4e03740f';
          notebookNotes = 'List and describe the location of major anatomical regions and abdominopelvic quadrants.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9caad43c-b12d-4d86-a095-d6b3657fb9e6';
          notebookNotes = 'Allosteric mechanisms and feedback inhibition in metabolic pathway regulation.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/596f766e-34c6-4a98-863f-7adb67c71ef5';
          notebookNotes = 'Cellular and extracellular matrix components of bone tissue (osteoprogenitor cells, osteoblasts, osteocytes, osteoclasts, matrix).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/17c1fabc-07fb-47f5-a78b-333dec9d7ab0';
          notebookNotes = 'Classify neurons structurally (multipolar, bipolar, unipolar) and functionally (sensory/afferent, motor/efferent, interneurons/association).';
        }
      } else if (student.id === 'XXX7615') { // J. R. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/990cde96-2338-4adb-954d-09541d5089e7';
          notebookNotes = 'Describe the structure and function of cellular organelles (nucleus, ribosomes, ER, Golgi apparatus, mitochondria, lysosomes, peroxisomes).';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/80f736e0-0a18-4f0e-9ec6-8caa75502b1f';
          notebookNotes = 'Describe the microscopic components within a skeletal muscle fiber (sarcolemma, T-tubules, sarcoplasmic reticulum, terminal cisternae, triads).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/fb2f2224-c5c5-4a89-b521-3a9527d843c4';
          notebookNotes = 'Distinguish between the sympathetic and parasympathetic divisions of the autonomic nervous system in structural origin, pathway lengths, and bodily functions.';
        }
      } else if (student.id === 'XXX5287') { // S. N. R. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/bbf9aaaf-a9c4-453f-94df-de4d0e389149';
          notebookNotes = 'Describe the structural components and cellular functions of the cytoskeleton (microfilaments, intermediate filaments, microtubules).';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/53c67ff3-847c-47f0-b2a5-1822a3edb43d';
          notebookNotes = 'Describe the accessory structures of the skin and explain their functions (hair follicles, sebaceous glands, sweat glands, and nails)';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b2a1ccc5-4f7b-4e04-a598-161a701e4cd7';
          notebookNotes = 'Describe the arrangement and molecular composition of a sarcomere: actin, myosin, troponin, tropomyosin, Z-discs, I-bands, A-bands, H-zones, M-lines.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/bcf80661-14a6-46bc-8ddb-36e9813d9b07';
          notebookNotes = 'Compare sympathetic and parasympathetic neurotransmitters (acetylcholine, norepinephrine) and their adrenergic and cholinergic receptor types on visceral effectors.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/f8804247-3b38-4fd3-8155-3e41fd7b8685?fullscreenApplet=true&showAssistant=true&showPreview=true';
          gameTitle = 'HomeoLab';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "HomeoLab" — interactive physiology laboratory modeling A&P I homeostatic feedback loops, sensors, integrators, and effector regulation.';
        }
      } else if (student.id === 'XXX6428') { // A. K. O. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/eb600c90-3471-4a17-9916-01b32b5b96a8?original_referer=https:%2F%2Fd2l.lonestar.edu%23';
          notebookNotes = 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ae91ee64-adda-41e0-9a9c-431c45fecea9';
          notebookNotes = 'Describe the cellular processes of growth and keratinization in the epidermis.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/07e9bdef-24ba-449a-ae46-8749b5288930?authuser=3';
          notebookNotes = 'Compare and contrast the structure, location, histology, and control of skeletal, cardiac, and smooth muscle tissue.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b08e4771-b588-4ab6-b11f-d80ea1b64900';
          notebookNotes = 'Identify the 12 pairs of cranial nerves by Roman numeral and name, classifying their functional fiber types (sensory, motor, mixed) and major actions.';
        }
      } else if (student.id === 'XXX5965') { // S. G. H. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b59c93a8-3e4e-499a-bec9-825e2e6d0425';
          notebookNotes = 'Compare and contrast lipids (triglycerides, phospholipids, steroids) in molecular structure and cellular roles.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a2fef656-3e6f-4b85-a8b2-eb5f14d07c90';
          notebookNotes = 'Describe the structure, locations, and functions of mucous, serous, cutaneous, and synovial membranes.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6e1c5474-0ee2-4aee-8982-975bdaa475ee';
          notebookNotes = 'Explain the relationship between the anatomical and functional classifications of joints.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/26de7b91-4fc6-45cc-b897-0d5964a5df3d';
          notebookNotes = 'Discuss the formation, circulation, and functions of cerebrospinal fluid (CSF) through the ventricular system and subarachnoid space.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/9d9334cd-4b6c-4dc8-915c-9d4a7d4bacd0?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'Lipid Matrix';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "Lipid Matrix" — interactive lipid biochemistry game comparing triglycerides, phospholipids, and steroids in molecular structure and cellular roles.';
        }
      } else if (student.id === 'XXX2484') { // G. N. R. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/74553f4f-9527-4ed6-b92f-40116db975cf';
          notebookNotes = 'Compare and contrast vesicular transport mechanisms: phagocytosis, pinocytosis, receptor-mediated endocytosis, and exocytosis.';
        }
      } else if (student.id === 'XXX0125') { // M. A. S. (Section 1101)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/abc745af-8247-40b3-a541-df7818fb6b24';
          notebookNotes = 'Describe the events in each phase of somatic cell division (mitosis: prophase, metaphase, anaphase, telophase and cytokinesis).';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/fee9be47-4035-4091-a65d-ac1afa2933d3';
          notebookNotes = 'Distinguish among first-, second-, and third-degree burns and describe the healing process for each.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/5dc16868-f801-4db9-bf8a-33d48a807d7f';
          notebookNotes = 'Describe the sequence of events involved in excitation-contraction coupling and the cross-bridge cycle of skeletal muscle contraction.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/1711d306-bbd7-461a-9c96-4607b510ede9';
          notebookNotes = 'Classify sensory receptors based on microscopic structure, location of stimuli, and type of stimulus detected (mechanoreceptors, thermoreceptors, photoreceptors, chemoreceptors, nociceptors).';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://aistudio.google.com/apps/2de37ee8-26e5-4724-8d68-32ec259e12f5?showAssistant=true&showPreview=true&fullscreenApplet=true';
          gameTitle = 'Brio Bridge Lab';
          grade = '100 / 100 (Extra Credit)';
          feedback = 'Outstanding Final Extra Credit AI Studio Game: "Brio Bridge Lab" — interactive skeletal muscle cross-bridge cycling and excitation-contraction coupling laboratory.';
        }
      } else if (student.id === 'XXX6137') { // J. B. B. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/188966cd-4a59-4723-aa94-dc8fc446a165';
          notebookNotes = 'List and describe the location of major anatomical regions and abdominopelvic quadrants.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ef8ebdeb-f063-4325-9772-24cc358b736c';
          notebookNotes = 'Describe how metabolic pathways and enzymes are regulated by allosteric mechanisms and feedback inhibition.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/74d67d0b-f846-4dd0-a884-622c73592cd7';
          notebookNotes = 'List and describe the cellular and extracellular matrix components of bone tissue (osteoprogenitor cells, osteoblasts, osteocytes, osteoclasts).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/70e22a5f-3ee2-4733-a0de-f8496532487d';
          notebookNotes = 'Classify neurons structurally (multipolar, bipolar, unipolar) and functionally (sensory/afferent, motor/efferent, interneurons/association).';
        }
      } else if (student.id === 'XXX6488') { // A. R. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ef2bc406-a96a-40af-92c9-7af62bae6207';
          notebookNotes = 'Define acid, base, buffer, and interpret the pH scale with respect to hydrogen ion concentration.';
        }
      } else if (student.id === 'XXX7078') { // F. A. M. (Section 1501)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/54c68003-1a57-44ce-8cc1-66ea0be6f2c9';
          notebookNotes = 'Explain the mechanisms of covalent, ionic, and hydrogen chemical bonds with biological examples.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c6f9f661-5fa6-4833-8591-9e3e8f16f071';
          notebookNotes = 'Describe the structural components common to all connective tissues: cells, ground substance, and protein fibers.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f6717abe-e2a1-4166-9b8b-b8351f91ac32';
          notebookNotes = 'Identify major bones and anatomical landmarks of the axial skeleton (skull, vertebral column, thoracic cage).';
        }
      } else if (student.id === 'XXX2582') { // K. Y. G. (Section 1501)
        if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/f8a0607c-6b72-4acb-b587-ccec183fc5a1';
          notebookNotes = 'Compare and contrast exocrine glands (merocrine, apocrine, holocrine) and endocrine glands.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/1cc1b30a-8ad7-4264-b7b3-ad703ac06b45';
          notebookNotes = 'Classify bones of the human skeleton based on their shape (long, short, flat, irregular, sesamoid).';
        }
      } else if (student.id === 'XXX7365') { // F. D. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/3b4bffd9-aa6d-45ec-b85d-d84675f48f5c';
          notebookNotes = 'Explain why negative feedback is the predominant homeostatic regulatory mechanism in the body.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/61abf449-aea4-4cc8-838f-738b9f6b9efd';
          notebookNotes = 'Describe the general characteristics and structural classification of epithelial tissues.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c629c396-e233-44ac-b1a1-28eabe905610';
          notebookNotes = 'Explain the roles of parathyroid hormone (PTH), calcitriol, and calcitonin in plasma calcium regulation and bone remodeling.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2fb3279a-1ea7-4c4b-bc1d-d4582e7b0b37';
          notebookNotes = 'Compare and contrast graded potentials and action potentials in amplitude, duration, propagation, and channels involved.';
        } else if (exam === 'Final') {
          status = 'submitted';
          gameUrl = 'https://skeletal-muscle-contraction-game.ai.studio/';
          gameTitle = 'Skeletal Muscle Contraction: The Bio-Circuit';
        }
      } else if (student.id === 'XXX9205') { // I. D. L. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/fcff15d6-aa7b-44b7-9a7c-4ceaab462506';
          notebookNotes = 'Describe the physiologically important properties of water (solvency, thermal stability, reactivity, lubrication).';
        }
      } else if (student.id === 'XXX9509') { // V. A. C. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/9c385ba8-e564-4761-b6a4-37467e2eb8e0?original_referer=https:%2F%2Fd2l.lonestar.edu%23';
          notebookNotes = 'List the organ systems of the human body and summarize their primary functions.';
        } else if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/b032c4a7-32e6-42e8-adc7-3c1fb32bc4e6';
          notebookNotes = 'Describe the anaerobic pathway of lactic acid fermentation and compare its energy yield to aerobic respiration.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/6ae6a0c9-6e12-467c-90b6-20f0508b159f';
          notebookNotes = 'Describe how the location and distribution of red and yellow bone marrow varies across a lifetime.';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/c542929b-052e-4693-a304-c1ed7c628fa8';
          notebookNotes = 'Describe the structure and functions of myelin, the neurilemma, and nodes of Ranvier.';
        }
      } else if (student.id === 'XXX7444') { // D. J. C. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/2531740a-b1cd-44c5-8f5e-912075f62774';
          notebookNotes = 'Define homeostasis and explain the components of a homeostatic mechanism (receptor, control center, effector).';
        }
      } else if (student.id === 'XXX3673') { // C. I. (Section 1201)
        if (exam === 'LE1') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/54b64743-e973-42f1-b5e7-13066ce325fe';
          notebookNotes = 'Describe the charge, mass, and location of subatomic particles (protons, neutrons, electrons) in an atom.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/57c739ba-eb39-4d73-9188-7f5b14897f26';
          notebookNotes = 'Classify bones of the human skeleton based on their shape (long, short, flat, irregular, sesamoid).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/ebc99fbd-6f88-4be8-b604-e839fea9d2f9';
          notebookNotes = 'Compare continuous conduction in unmyelinated axons with saltatory conduction in myelinated axons.';
        }
      } else if (student.id === 'XXX9112') { // C. S. A. (Section 1201)
        if (exam === 'LE2') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/694d4573-a3c5-4aa6-bc97-f1458615e912';
          notebookNotes = 'Explain the central role of ATP in coupled metabolic reactions.';
        } else if (exam === 'LE3') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/bea8b184-4647-4937-9c08-babee6fd610c';
          notebookNotes = 'Identify and describe the structural components of a long bone (diaphysis, epiphyses, metaphyses, articular cartilage, periosteum, endosteum, medullary cavity).';
        } else if (exam === 'LE4') {
          status = 'submitted';
          notebookUrl = 'https://notebook.google.com/notebook/a9946a44-339e-439c-85ce-93115ef04960';
          notebookNotes = 'Describe the anatomy of a multipolar neuron (cell body/soma, dendrites, axon, axon hillock, initial segment, synaptic end bulbs).';
        }
      }

      const isSubmitted = status === 'submitted' || status === 'reviewed';
      const isJL_LE4 = student.id === 'XXX9206' && exam === 'LE4';
      const isZS_LE4 = student.id === 'XXX1836' && exam === 'LE4';
      const isCS_LE3 = student.id === 'XXX9964' && exam === 'LE3';
      const isWT = student.id === 'XXX7626';

      let finalSloId = slo.id;
      let finalSloText = slo.text;
      let finalHapsCode = slo.hapsCode;
      let finalHapsNominal = slo.hapsNominal;
      let finalChapter = slo.chapter;

      if (isJL_LE4) {
        finalSloId = 'LE4-SLO-ADV';
        finalSloText = 'Detail the countercurrent multiplier and urea trapping mechanisms forming concentrated urine under ADH.';
        finalHapsCode = 'AP-19-N-04-03';
        finalHapsNominal = 'Countercurrent multiplier & urea trapping under ADH';
        finalChapter = 'Renal Physiology / ADH';
      } else if (isZS_LE4) {
        finalSloId = 'LE4-SLO-RMP';
        finalSloText = 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.';
        finalHapsCode = 'AP-19-H-04-01';
        finalHapsNominal = 'Resting membrane potential across neuronal membranes';
        finalChapter = 'Chapter 10';
      } else if (isCS_LE3) {
        finalSloId = 'LE3-SLO-29';
        finalSloText = 'Interpret a graph of tension vs. stimulus intensity and explain motor unit recruitment and the size principle.';
        finalHapsCode = 'AP-19-G-06-04';
        finalHapsNominal = 'Recruitment and tension vs stimulus intensity';
        finalChapter = 'Chapter 9';
      } else if (isWT) {
        if (exam === 'LE1') {
          finalSloId = 'LE1-SLO-21';
          finalSloText = 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.';
          finalHapsCode = 'AP-19-C-09-01';
          finalHapsNominal = 'Resting membrane potential';
          finalChapter = 'Chapter 3';
        } else if (exam === 'LE2') {
          finalSloId = 'LE2-SLO-21';
          finalSloText = 'Describe the cellular processes of growth and keratinization in the epidermis.';
          finalHapsCode = 'AP-19-E-02-04';
          finalHapsNominal = 'Growth and keratinization of epidermis';
          finalChapter = 'Chapter 6';
        } else if (exam === 'LE3') {
          finalSloId = 'LE3-SLO-21';
          finalSloText = 'Compare and contrast the structure, location, histology, and control of skeletal, cardiac, and smooth muscle tissue.';
          finalHapsCode = 'AP-19-G-02-01';
          finalHapsNominal = 'Skeletal, cardiac, and smooth muscle comparison';
          finalChapter = 'Chapter 9';
        } else if (exam === 'LE4') {
          finalSloId = 'LE4-SLO-21';
          finalSloText = 'Identify the 12 pairs of cranial nerves by Roman numeral and name, classifying their functional fiber types (sensory, motor, mixed) and major actions.';
          finalHapsCode = 'AP-19-H-11-01';
          finalHapsNominal = 'Cranial nerves and major functions';
          finalChapter = 'Chapter 11';
        }
      }

      assignments.push({
        id: assignmentId,
        studentId: student.id,
        studentName: student.name,
        studentSection: student.section,
        exam,
        sloId: finalSloId,
        sloText: finalSloText,
        hapsCode: finalHapsCode,
        hapsNominal: finalHapsNominal,
        chapter: finalChapter,
        notebookUrl,
        notebookNotes,
        deliverables: notebookUrl ? {
          audio: true,
          video: true,
          slideDeck: true,
          infographic: true,
          flashcards: true,
        } : undefined,
        gameUrl,
        gameTitle,
        status,
        grade,
        feedback,
        submittedAt: isSubmitted ? (student.id === 'XXX0060' || student.id === 'XXX5782' ? '2026-09-04' : '2026-08-20') : undefined,
        updatedAt: '2026-09-04',
      });
    });
  });

  // Ensure every catalog SLO across LE1, LE2, LE3, LE4, and Final is included even if not yet developed/assigned
  exams.forEach((exam) => {
    const slos = ALL_EXAM_SLOS[exam] || [];
    const coveredTexts = new Set(
      assignments
        .filter((a) => a.exam === exam)
        .map((a) => a.sloText.trim().toLowerCase())
    );

    slos.forEach((slo) => {
      if (!coveredTexts.has(slo.text.trim().toLowerCase())) {
        assignments.push({
          id: `${slo.id}-OPEN`,
          studentId: 'OPEN',
          studentName: 'Open SLO (Not Yet Developed)',
          studentSection: 'Open',
          exam,
          sloId: slo.id,
          sloText: slo.text,
          hapsCode: slo.hapsCode,
          hapsNominal: slo.hapsNominal,
          chapter: slo.chapter,
          status: 'assigned',
          updatedAt: '2026-09-04',
        });
      }
    });
  });

  return assignments;
}

export function generateInitialAIGames(): AIGameData[] {
  return [
    {
      id: 'game-demo-1',
      studentId: '9990001',
      studentName: 'BIOL 2401 Dr. G.',
      studentSection: 'Instructor',
      sloText: 'Synthesize the fundamental homeostatic mechanisms that unify all organ systems in Human Anatomy & Physiology I.',
      hapsCode: 'AP-19-A-07-01',
      hapsNominal: 'Organ systems and components',
      gameTitle: 'HomeoSync - Anatomy & Physiology Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://homeosync-anatomy-physiology-game.ai.studio',
      geminiPrompt: 'Master exemplar physiology game: HomeoSync balances organ systems, homeostatic mechanisms, and clinical feedback challenges across human anatomy and physiology.',
      status: 'ready',
      extraCreditScore: 100,
      submittedAt: '2026-08-20',
      questions: [
        {
          question: 'In a negative feedback loop for body temperature, what serves as the primary control center?',
          options: ['Hypothalamus', 'Skeletal muscles', 'Sweat glands', 'Skin thermoreceptors'],
          correctIndex: 0,
          explanation: 'The hypothalamus receives afferent signals from thermoreceptors and coordinates efferent responses.',
        },
        {
          question: 'What is the immediate physiological response of cutaneous blood vessels to severe cold exposure?',
          options: ['Vasoconstriction to conserve core heat', 'Vasodilation to increase skin radiation', 'Diapedesis', 'Apoptosis'],
          correctIndex: 0,
          explanation: 'Vasoconstriction reduces peripheral blood flow, keeping warm blood concentrated in vital organs.',
        },
      ],
    },
    {
      id: 'game-demo-2',
      studentId: 'XXX6309',
      studentName: 'A. M. A.',
      studentSection: '1501',
      sloText: 'Explain how a cell divides.',
      hapsCode: 'AP-19-C-13-01',
      hapsNominal: 'Cell cycle phases & mitosis',
      gameTitle: 'Mitosis Stage Runner & Chromosome Sorter',
      gameType: 'quiz',
      aiStudioUrl: 'https://aistudio.google.com/prompts/demo-mitosis-runner',
      geminiPrompt: 'Design a rapid-fire quiz game with Gemini that tests chromosome alignment, spindle fiber attachments, and cytokinesis checkpoints.',
      status: 'submitted',
      extraCreditScore: 95,
      submittedAt: '2026-08-21',
      questions: [
        {
          question: 'During which phase of mitosis do sister chromatids separate and migrate to opposite poles?',
          options: ['Anaphase', 'Metaphase', 'Prophase', 'Telophase'],
          correctIndex: 0,
          explanation: 'During anaphase, centromeres split and sister chromatids are pulled toward spindle poles.',
        },
      ],
    },
    {
      id: 'game-cec-0060',
      studentId: 'XXX0060',
      studentName: 'C. E. C.',
      studentSection: '1101',
      sloText: 'Explain how calcium homeostasis is dynamically regulated through interactions among bone tissue, hormones, and the kidneys (Chapter 7).',
      hapsCode: 'AP-19-F-09-01',
      hapsNominal: 'Skeletal system & calcium homeostasis',
      gameTitle: 'CalciBalance: Calcium Homeostasis & Organ Regulation Lab',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/44115d52-f410-474b-a899-166bb751cbf8?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Build an interactive educational lab simulation where students regulate blood calcium levels by balancing parathyroid hormone (PTH), calcitriol, and calcitonin across bone, kidney, and gastrointestinal target organs.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-04',
      questions: [
        {
          question: 'When blood calcium (Ca²⁺) drops below 9.0 mg/dL, which endocrine gland secretes parathyroid hormone (PTH)?',
          options: ['Parathyroid glands', 'Thyroid parafollicular C-cells', 'Anterior pituitary gland', 'Adrenal cortex'],
          correctIndex: 0,
          explanation: 'Parathyroid glands detect hypocalcemia via calcium-sensing receptors and immediately secrete PTH into circulation.',
        },
        {
          question: 'What is the primary action of PTH on bone tissue to restore normal blood calcium levels?',
          options: [
            'Stimulates osteoclast activity and proliferation to resorb bone matrix',
            'Stimulates osteoblasts to deposit hydroxyapatite mineral crystals',
            'Inhibits collagen fiber synthesis in osteons',
            'Promotes calcification of articular hyaline cartilage'
          ],
          correctIndex: 0,
          explanation: 'PTH promotes osteoclast-mediated bone resorption, releasing calcium and phosphate ions into the blood.',
        },
        {
          question: 'In the kidneys, PTH stimulates tubular reabsorption of calcium while promoting the activation of which essential hormone?',
          options: ['Calcitriol (active 1,25-dihydroxyvitamin D3)', 'Calcitonin', 'Aldosterone', 'Erythropoietin'],
          correctIndex: 0,
          explanation: 'PTH activates the renal 1α-hydroxylase enzyme to produce calcitriol, which significantly enhances intestinal calcium absorption.',
        },
      ],
    },
    {
      id: 'game-dac-5782',
      studentId: 'XXX5782',
      studentName: 'D. A. C.',
      studentSection: '1101',
      sloText: 'Compare and contrast how the four primary tissue types contribute to the structure and function of the integumentary and musculoskeletal systems (Chapters 5–9).',
      hapsCode: 'AP-19-D-01-03',
      hapsNominal: 'General features of tissue types',
      gameTitle: 'Tissue Architect: Integumentary & Musculoskeletal Systems',
      gameType: 'quiz',
      aiStudioUrl: 'https://aistudio.google.com/apps/7f603830-1bbb-4c05-b037-6d6cd59d8801?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Create a tissue architecture puzzle game connecting epithelial, connective, muscular, and nervous tissue functions to the epidermis, dermis, skeleton, and muscular movement.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-04',
      questions: [
        {
          question: 'Which specific epithelial tissue forms the durable, protective outer barrier of the skin epidermis?',
          options: [
            'Keratinized stratified squamous epithelium',
            'Non-keratinized simple columnar epithelium',
            'Pseudostratified ciliated columnar epithelium',
            'Transitional epithelium (urothelium)'
          ],
          correctIndex: 0,
          explanation: 'The epidermis is composed of keratinized stratified squamous epithelium designed to resist abrasion, dehydration, and pathogen entry.',
        },
        {
          question: 'What category of connective tissue comprises the deep reticular layer of the dermis, providing multi-directional tensile strength?',
          options: [
            'Dense irregular connective tissue',
            'Dense regular connective tissue',
            'Elastic hyaline cartilage',
            'Loose areolar connective tissue'
          ],
          correctIndex: 0,
          explanation: 'The reticular layer of the dermis consists of dense irregular connective tissue packed with interwoven collagen fiber bundles.',
        },
        {
          question: 'How do muscular and nervous tissues cooperate to execute voluntary movement in the musculoskeletal system?',
          options: [
            'Somatic motor neurons release acetylcholine at neuromuscular junctions to stimulate skeletal muscle fibers',
            'Autonomic neurons stimulate cardiac intercalated discs to pull tendons',
            'Sensory afferents directly contract osteon canaliculi',
            'Neuroglial ependymal cells shorten myofibrils'
          ],
          correctIndex: 0,
          explanation: 'Somatic motor neurons synapse with skeletal muscle fibers at neuromuscular junctions, releasing acetylcholine to initiate contraction.',
        },
      ],
    },
    {
      id: 'game-ym-8264',
      studentId: 'XXX8264',
      studentName: 'Y. M.',
      studentSection: '1201',
      sloText: 'Synthesize the fundamental homeostatic mechanisms that unify all organ systems in Human Anatomy & Physiology I.',
      hapsCode: 'AP-19-A-07-01',
      hapsNominal: 'Organ systems and components',
      gameTitle: 'Homeostasis Unifier: Human Physiology Systems Quest',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/e8eeda31-8181-4152-a9a6-6d8447d31162?fullscreenApplet=true',
      geminiPrompt: 'Create an interactive human physiology adventure uniting nervous, endocrine, musculoskeletal, and cardiovascular homeostatic mechanisms.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-05',
      questions: [
        {
          question: 'Which two physiological systems act as the primary extrinsic regulatory controllers of homeostatic balance across the body?',
          options: ['Nervous and Endocrine systems', 'Integumentary and Skeletal systems', 'Digestive and Lymphatic systems', 'Muscular and Urinary systems'],
          correctIndex: 0,
          explanation: 'The nervous system delivers rapid electrical impulses while the endocrine system secretes blood-borne chemical hormones for systemic regulation.',
        },
        {
          question: 'In a homeostatic negative feedback loop, what is the role of the receptor?',
          options: [
            'Detects changes in a specific physiological variable or stimulus',
            'Compares the variable against the set point and commands action',
            'Carries out physiological modifications to reverse the disturbance',
            'Synthesizes peptide hormones for systemic circulation'
          ],
          correctIndex: 0,
          explanation: 'Sensory receptors monitor physiological variables and report alterations via afferent pathways to the control center.',
        },
      ],
    },
    {
      id: 'game-aam-5971',
      studentId: 'XXX5971',
      studentName: 'A. A. M.',
      studentSection: '1201',
      sloText: 'Explain how chemistry, cellular biology, and transport mechanisms establish the biological foundation for tissue function (Chapters 1–3).',
      hapsCode: 'AP-19-F-02-01',
      hapsNominal: 'Bone tissue cellular components',
      gameTitle: 'BioFoundations: Chemical & Cellular Tissue Physiology',
      gameType: 'quiz',
      aiStudioUrl: 'https://aistudio.google.com/apps/c5a47a51-e518-4e7f-a110-6e899c6da94e?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Create an educational biology quest testing fundamental biomolecules, cellular organelles, membrane transport, and tissue histology.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-05',
      questions: [
        {
          question: 'Which cellular transport mechanism consumes ATP energy directly to move ions against their electrochemical gradient?',
          options: ['Primary active transport (e.g., Na⁺/K⁺-ATPase pump)', 'Simple lipid diffusion', 'Facilitated diffusion through leak channels', 'Osmotic water flow'],
          correctIndex: 0,
          explanation: 'Primary active transport directly hydrolyzes ATP to move solutes uphill against their electrochemical gradients.',
        },
        {
          question: 'Which cellular organelle is responsible for synthesizing ATP via oxidative phosphorylation and the citric acid cycle?',
          options: ['Mitochondria', 'Rough endoplasmic reticulum', 'Golgi complex', 'Peroxisomes'],
          correctIndex: 0,
          explanation: 'Mitochondria are the primary metabolic powerhouses that generate cellular ATP through aerobic respiration.',
        },
      ],
    },
    {
      id: 'game-jp-9974',
      studentId: 'XXX9974',
      studentName: 'J. P.',
      studentSection: '1201',
      sloText: 'Correlate cellular metabolism and respiration pathways with physiological energy demands across active human tissues (Chapter 4).',
      hapsCode: 'AP-19-O-01-04',
      hapsNominal: 'Cellular respiration phases and pathways',
      gameTitle: 'Metabolic Bioenergetics & Respiration Arena',
      gameType: 'rapid-recall',
      aiStudioUrl: 'https://aistudio.google.com/apps/b4ddbcb9-302e-4289-b110-2910c48b67ff?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'Design a high-energy metabolic bioenergetics simulation game exploring glycolysis, the citric acid cycle, and electron transport in human tissues.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-05',
      questions: [
        {
          question: 'Under anaerobic conditions or high-intensity skeletal muscle contraction, pyruvate is reduced to what molecule to regenerate NAD⁺?',
          options: ['Lactate (lactic acid)', 'Acetyl-CoA', 'Oxaloacetate', 'Citrate'],
          correctIndex: 0,
          explanation: 'Lactate dehydrogenase reduces pyruvate to lactate, oxidizing NADH to NAD⁺ so glycolysis can sustain rapid anaerobic ATP synthesis.',
        },
        {
          question: 'What is the final electron acceptor in the mitochondrial electron transport chain during aerobic cellular respiration?',
          options: ['Molecular oxygen (O₂)', 'Cytochrome c', 'Ubiquinone (CoQ)', 'Carbon dioxide (CO₂)'],
          correctIndex: 0,
          explanation: 'Molecular oxygen serves as the terminal electron acceptor, accepting electrons and protons to form metabolic water (H₂O).',
        },
      ],
    },
    {
      id: 'game-hw-3449',
      studentId: 'XXX3449',
      studentName: 'H. W.',
      studentSection: '1201',
      sloText: 'Synthesize the fundamental homeostatic mechanisms that unify all organ systems in Human Anatomy & Physiology I.',
      hapsCode: 'AP-19-A-07-01',
      hapsNominal: 'Organ systems and components',
      gameTitle: 'HomeoSync v1.0: Cybernetic Homeostasis & Cross-System Synthesis',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://homeosync-a-p-i-homeostasis-synthesis-game.ai.studio/',
      geminiPrompt: 'Design a cybernetic homeostasis simulation game connecting nervous, endocrine, musculoskeletal, and sensory organ systems in A&P I.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-06',
      questions: [
        {
          question: 'In a complex cybernetic feedback loop maintaining arterial blood pressure, which sensor-effector pathway provides rapid compensatory response to sudden orthostatic hypotension?',
          options: [
            'Arterial baroreceptor reflex triggering sympathetic vasoconstriction and tachycardia',
            'Renin-angiotensin-aldosterone axis promoting renal sodium retention',
            'Atrial natriuretic peptide (ANP) release causing systemic vasodilation',
            'Hypothalamic osmoreceptor stimulation of antidiuretic hormone (ADH) secretion'
          ],
          correctIndex: 0,
          explanation: 'Arterial baroreceptors in the carotid sinus and aortic arch detect acute drops in stretch, rapidly increasing sympathetic output to restore blood pressure within seconds.',
        },
        {
          question: 'How do negative feedback loops ensure physiological stability across interconnected organ systems?',
          options: [
            'By sensing deviations from a set point and initiating effector responses that counteract the initial stimulus',
            'By amplifying the initial perturbation to accelerate physiological change until a climatic event occurs',
            'By isolating individual organ systems to operate without neural or humoral communication',
            'By maintaining constant, unchangeable internal variables without any biological fluctuation'
          ],
          correctIndex: 0,
          explanation: 'Negative feedback mechanisms detect shifts away from homeostatic set points and mobilize effectors to oppose the stimulus, preserving dynamic equilibrium across organ systems.',
        },
      ],
    },
    {
      id: 'game-mpr-4555',
      studentId: 'XXX4555',
      studentName: 'M. P. R.',
      studentSection: '1201',
      sloText: 'Compare and contrast how the four primary tissue types contribute to the structure and function of the integumentary and musculoskeletal systems (Chapters 5–9).',
      hapsCode: 'AP-19-D-01-03',
      hapsNominal: 'General features of tissue types',
      gameTitle: 'Tissue Matrix: Integumentary & Musculoskeletal A&P Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/5ed18507-22ed-463a-b7f4-6b67a2e8498c?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'Develop an interactive histology and anatomical synthesis game exploring how epithelial, connective, muscle, and nervous tissues integrate across the integumentary and musculoskeletal systems.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-08',
      questions: [
        {
          question: 'Which primary tissue type provides high tensile strength in tendons, connects bone to bone in ligaments, and forms the reticular dermis?',
          options: [
            'Dense regular and irregular connective tissue',
            'Stratified squamous keratinized epithelium',
            'Smooth muscle tissue with intercalated discs',
            'Pseudostratified ciliated columnar tissue'
          ],
          correctIndex: 0,
          explanation: 'Dense regular connective tissue forms tendons and ligaments, while dense irregular connective tissue provides multidirectional tensile strength in the dermis.',
        },
        {
          question: 'In skeletal muscle hierarchical organization, which connective tissue wrapping surrounds individual muscle fascicles?',
          options: [
            'Perimysium',
            'Epimysium',
            'Endomysium',
            'Hypodermis'
          ],
          correctIndex: 0,
          explanation: 'The perimysium surrounds and bundles individual muscle fibers into functional units called fascicles.',
        },
      ],
    },
    {
      id: 'game-jrt-3232',
      studentId: 'XXX3232',
      studentName: 'J. R. T.',
      studentSection: '1201',
      sloText: 'Compare and contrast the somatic motor nervous system and autonomic nervous system in target tissues, pathways, and neurochemistry (Chapters 11 & 12).',
      hapsCode: 'AP-19-H-02-03',
      hapsNominal: 'Nervous system response to stimuli',
      gameTitle: 'NeuroPathways: Somatic & Autonomic Nervous Systems Quest',
      gameType: 'rapid-recall',
      aiStudioUrl: 'https://aistudio.google.com/apps/80622894-1040-46af-b376-6778cdfe8de3?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Design an interactive neurobiology game contrasting somatic motor efferents and autonomic two-neuron pathways, neurotransmitters, and receptor mechanisms.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-08',
      questions: [
        {
          question: 'How do somatic motor pathways differ structurally from autonomic efferent pathways?',
          options: [
            'Somatic motor pathways use a single lower motor neuron extending from CNS directly to skeletal muscle, while autonomic pathways utilize a two-neuron chain (preganglionic and postganglionic)',
            'Somatic pathways always synapse in sympathetic chain ganglia before reaching involuntary smooth muscle',
            'Autonomic pathways only utilize unmyelinated fibers with voluntary conscious control',
            'Somatic pathways release norepinephrine onto muscarinic cholinergic receptors'
          ],
          correctIndex: 0,
          explanation: 'Somatic motor pathways have a single heavily myelinated axon reaching directly to skeletal muscle, whereas autonomic pathways require preganglionic and postganglionic neurons in series.',
        },
        {
          question: 'Which neurotransmitter is universally released by all preganglionic autonomic neurons and all somatic motor neurons?',
          options: [
            'Acetylcholine (ACh)',
            'Norepinephrine (NE)',
            'Epinephrine',
            'Dopamine'
          ],
          correctIndex: 0,
          explanation: 'Acetylcholine (ACh) is universally released by somatic motor neurons and preganglionic neurons of both sympathetic and parasympathetic divisions, binding to nicotinic cholinergic receptors.',
        },
      ],
    },
    {
      id: 'game-mt-8028',
      studentId: 'XXX8028',
      studentName: 'M. T.',
      studentSection: '1501',
      sloText: 'Correlate cellular metabolism and respiration pathways with physiological energy demands across active human tissues (Chapter 4).',
      hapsCode: 'AP-19-O-01-04',
      hapsNominal: 'Cellular respiration phases and pathways',
      gameTitle: 'CardioQuest: A&P Heart Flow & Hemodynamics',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/3051a604-b1f4-49d9-827d-144b917e9183?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'Design an interactive clinical physiology game challenging students on cardiac blood flow sequence, heart chamber pressures, valve mechanics, and systemic hemodynamics.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-10',
      questions: [
        {
          question: 'Following systemic venous return through the superior and inferior vena cavae, into which heart chamber does deoxygenated blood first enter?',
          options: [
            'Right atrium',
            'Right ventricle',
            'Left atrium',
            'Pulmonary trunk'
          ],
          correctIndex: 0,
          explanation: 'Deoxygenated venous blood from systemic circulation enters the right atrium via the superior and inferior vena cavae and coronary sinus.',
        },
        {
          question: 'During ventricular systole, which heart valves are forced open to permit blood ejection into the great vessels?',
          options: [
            'Aortic and pulmonary semilunar valves',
            'Tricuspid and bicuspid (mitral) atrioventricular valves',
            'Eustachian valve and foramen ovale',
            'Coronary sinus valve'
          ],
          correctIndex: 0,
          explanation: 'High ventricular pressures overcome systemic arterial backpressure, forcing the aortic and pulmonary semilunar valves open.',
        },
      ],
    },
    {
      id: 'game-sls-2513',
      studentId: 'XXX2513',
      studentName: 'S. L. S.',
      studentSection: '1501',
      sloText: 'Explain how chemistry, cellular biology, and transport mechanisms establish the biological foundation for tissue function (Chapters 1–3).',
      hapsCode: 'AP-19-F-02-01',
      hapsNominal: 'Biological foundations: cellular to tissue organization',
      gameTitle: 'BioFoundation: Cellular to Tissue A&P Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/22d86fa8-8b7f-4176-8ed5-079f5e838e72?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'Design an interactive A&P review game exploring how biochemical macromolecules, cellular transport mechanisms, and organelles coordinate to sustain histological tissue physiology.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-10',
      questions: [
        {
          question: 'Which biomacromolecule serves as the primary immediate source of cellular ATP through glycolysis and oxidative phosphorylation?',
          options: [
            'Carbohydrates (monosaccharides like glucose)',
            'Phospholipids',
            'Triglycerides',
            'Nucleic acids'
          ],
          correctIndex: 0,
          explanation: 'Carbohydrates, particularly glucose, are rapidly catabolized to produce cellular ATP via glycolysis, the citric acid cycle, and oxidative phosphorylation.',
        },
        {
          question: 'What cellular transport mechanism moves solutes against their electrochemical gradient using direct energy from ATP hydrolysis?',
          options: [
            'Primary active transport',
            'Facilitated diffusion',
            'Simple diffusion',
            'Osmosis'
          ],
          correctIndex: 0,
          explanation: 'Primary active transport directly hydrolyzes ATP to move ions and solutes against their concentration or electrical gradient (e.g., Na+/K+ ATPase pump).',
        },
      ],
    },
    {
      id: 'game-dyd-9119',
      studentId: 'XXX9119',
      studentName: 'D. Y. D.',
      studentSection: '1501',
      sloText: 'Explain how calcium homeostasis is dynamically regulated through negative feedback loops involving parathyroid hormone (PTH), calcitonin, osteoclasts, and kidneys.',
      hapsCode: 'AP-19-F-04-03',
      hapsNominal: 'Calcium homeostasis & regulation (PTH, calcitonin)',
      gameTitle: 'Calcium Equilibrium: A&P Homeostasis Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/fef0cbcd-a562-4c8c-b6a3-8955043bd4c2?showAssistant=true&showPreview=true',
      geminiPrompt: 'Design an interactive A&P simulation game where students balance systemic calcium ions through endocrine feedback loops of parathyroid hormone and calcitonin.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-11',
      questions: [
        {
          question: 'When blood calcium levels drop below the normal homeostatic set point, which endocrine gland releases parathyroid hormone (PTH)?',
          options: [
            'Parathyroid glands',
            'Thyroid parafollicular (C) cells',
            'Anterior pituitary gland',
            'Adrenal cortex',
          ],
          correctIndex: 0,
          explanation: 'Low blood calcium triggers the parathyroid glands to secrete PTH, stimulating osteoclast activity and renal calcium reabsorption.',
        },
        {
          question: 'How does calcitonin counteract hypercalcemia in systemic mineral regulation?',
          options: [
            'Inhibiting osteoclasts and promoting calcium deposition into bone matrix',
            'Stimulating osteoclasts to resorb bone matrix',
            'Increasing intestinal absorption of calcium via calcitriol',
            'Decreasing renal calcium excretion in urine',
          ],
          correctIndex: 0,
          explanation: 'Calcitonin, secreted by thyroid parafollicular cells during hypercalcemia, inhibits osteoclasts and stimulates bone calcium uptake.',
        },
      ],
    },
    {
      id: 'game-cb-9253',
      studentId: 'XXX9253',
      studentName: 'C. B.',
      studentSection: '1501',
      sloText: 'Correlate cellular metabolism and respiration pathways with physiological energy demands during resting, exercise, and fasting states.',
      hapsCode: 'AP-19-C-05-06',
      hapsNominal: 'Cellular metabolism and energy demands',
      gameTitle: 'Metabolic Pathways & Physiological Demands Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/c756a7e3-ac3b-454a-9cf3-1600c6c76bc8?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Design an interactive A&P challenge modeling cellular respiration, glycolysis, the citric acid cycle, and oxidative phosphorylation across resting, exercise, and fasting metabolic states.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-12',
      questions: [
        {
          question: 'During intense anaerobic exercise when oxygen delivery to skeletal muscle is insufficient, pyruvate is converted into which molecule to regenerate NAD+ for glycolysis?',
          options: [
            'Lactic acid (lactate)',
            'Acetyl-CoA',
            'Citric acid',
            'Oxaloacetate',
          ],
          correctIndex: 0,
          explanation: 'Under anaerobic conditions, lactate dehydrogenase reduces pyruvate to lactate, oxidizing NADH back to NAD+ so glycolysis can continue generating ATP.',
        },
        {
          question: 'In prolonged fasting states, what alternative fuel source is synthesized by the liver through beta-oxidation of fatty acids to nourish cardiac muscle and the brain?',
          options: [
            'Ketone bodies (acetoacetate, beta-hydroxybutyrate)',
            'Glycogen',
            'Essential amino acids',
            'Lactose',
          ],
          correctIndex: 0,
          explanation: 'During prolonged fasting or carbohydrate depletion, the liver converts acetyl-CoA from fatty acid breakdown into ketone bodies to supply energy to the brain and heart.',
        },
      ],
    },
    {
      id: 'game-nas-8698',
      studentId: 'XXX8698',
      studentName: 'N. A. S.',
      studentSection: '1201',
      sloText: 'Evaluate how the structural classification of joints directly dictates mobility, stability, and susceptibility to clinical pathology (Chapter 8).',
      hapsCode: 'AP-19-F-08-01',
      hapsNominal: 'Joint structural classification (fibrous, cartilaginous, synovial)',
      gameTitle: 'ArthroLogic: Joint Mechanics & Pathology Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://ai.studio/apps/44019fff-b160-4b75-8332-b15d3f0fb4cb?fullscreenApplet=true',
      geminiPrompt: 'Design an interactive A&P simulation game that tests how the structural classification of joints (fibrous, cartilaginous, synovial) dictates degrees of mobility, stability tradeoffs, and susceptibility to pathologies like osteoarthritis and rheumatoid arthritis.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-14',
      questions: [
        {
          question: 'Which structural class of joints features a fluid-filled cavity, provides the greatest range of motion, and is most susceptible to acute dislocations and degenerative osteoarthritis?',
          options: [
            'Synovial joints (diarthroses)',
            'Fibrous sutures (synarthroses)',
            'Cartilaginous symphyses (amphiarthroses)',
            'Gomphoses',
          ],
          correctIndex: 0,
          explanation: 'Synovial joints are diarthrotic and offer extensive mobility through a joint capsule and articular cartilage, but their high range of motion makes them vulnerable to injury and mechanical wear.',
        },
        {
          question: 'How does the autoimmune mechanism of rheumatoid arthritis differ pathologically from the wear-and-tear degeneration observed in primary osteoarthritis?',
          options: [
            'Rheumatoid arthritis involves immune-mediated chronic inflammation and pannus destruction of the synovial membrane, whereas osteoarthritis primarily involves progressive mechanical erosion of articular cartilage.',
            'Osteoarthritis is caused by systemic autoimmune antibodies attacking chondrocytes.',
            'Rheumatoid arthritis only affects fibrous joints such as cranial sutures.',
            'Osteoarthritis spares the articular cartilage and only affects the epiphyseal plates.',
          ],
          correctIndex: 0,
          explanation: 'Rheumatoid arthritis is an autoimmune disorder targeting the synovial membrane with inflammatory pannus formation, while osteoarthritis is a biomechanical breakdown of articular cartilage over time.',
        },
      ],
    },
    {
      id: 'game-yc-8782',
      studentId: 'XXX8782',
      studentName: 'Y. C.',
      studentSection: '1201',
      sloText: 'Compare and contrast how the four primary tissue types contribute to the structure and function of the integumentary and musculoskeletal systems (Chapters 5–9).',
      hapsCode: 'AP-19-D-01-01',
      hapsNominal: 'Four primary tissue types comparison',
      gameTitle: 'Tissue Architect: A&P Histology Quest',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/6a29bb9e-50d9-4e28-bd83-5ee1b22881ae?fullscreenApplet=true',
      geminiPrompt: 'Design an interactive histology and tissue architecture game exploring the four primary tissue types across integumentary and musculoskeletal systems, challenging students to match tissue histology with physiological function.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-15',
      questions: [
        {
          question: 'Which of the four primary tissue types is characterized by an abundance of extracellular matrix containing ground substance and protein fibers, serving to bind, support, and protect body organs?',
          options: [
            'Connective tissue',
            'Epithelial tissue',
            'Muscle tissue',
            'Nervous tissue',
          ],
          correctIndex: 0,
          explanation: 'Connective tissue is defined by relatively few cells surrounded by abundant extracellular matrix, providing tensile strength, elasticity, and physiological support.',
        },
        {
          question: 'How do the specialized intercellular junctions (such as desmosomes and tight junctions) of epithelial tissue support its role as the barrier layer of the integument?',
          options: [
            'They create continuous impermeable or mechanically resilient sheets preventing transcellular leakage and resisting mechanical shearing stress.',
            'They allow rapid electrical coupling similar to intercalated discs.',
            'They produce calcium phosphate mineral crystals for rigidity.',
            'They generate contractile force to adjust epidermal surface area.',
          ],
          correctIndex: 0,
          explanation: 'Tight junctions seal adjacent cell membranes to prevent water and solute leakage, while desmosomes anchor keratin intermediate filaments across cells to resist mechanical strain.',
        },
      ],
    },
    {
      id: 'game-fd-7365',
      studentId: 'XXX7365',
      studentName: 'F. D.',
      studentSection: '1201',
      sloText: 'Integrate the events of neural excitation, neuromuscular junction transmission, and sliding filament contraction in skeletal muscle performance (Chapters 9 & 10).',
      hapsCode: 'AP-19-G-03-01',
      hapsNominal: 'Neuromuscular junction & muscle contraction mechanism',
      gameTitle: 'Skeletal Muscle Contraction: The Bio-Circuit',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://skeletal-muscle-contraction-game.ai.studio/',
      geminiPrompt: 'Design an interactive A&P bio-circuit learning game exploring the sequence of events in neural excitation, acetylcholine release at the neuromuscular junction, action potential propagation down T-tubules, calcium release from the sarcoplasmic reticulum, and the sliding filament mechanism of skeletal muscle contraction.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-18',
      questions: [
        {
          question: 'What triggers the release of acetylcholine (ACh) from synaptic vesicles into the synaptic cleft at the neuromuscular junction?',
          options: [
            'Influx of calcium ions (Ca²⁺) through voltage-gated channels in the axon terminal upon action potential arrival',
            'Efflux of potassium ions (K⁺) through leakage channels',
            'Direct mechanical pulling of synaptic vesicles by actin filaments',
            'Depolarization of the muscle sarcolemma motor end plate',
          ],
          correctIndex: 0,
          explanation: 'When a nerve action potential reaches the axon terminal, it opens voltage-gated Ca²⁺ channels. Calcium influx triggers exocytosis of ACh vesicles into the synaptic cleft.',
        },
        {
          question: 'During excitation-contraction coupling, calcium ions released from the terminal cisternae of the sarcoplasmic reticulum bind to which regulatory protein?',
          options: [
            'Troponin',
            'Tropomyosin',
            'Myosin heavy chain',
            'Dystrophin',
          ],
          correctIndex: 0,
          explanation: 'Calcium binds to troponin, causing a conformational change that pulls tropomyosin away from the active binding sites on actin filaments.',
        },
        {
          question: 'What immediate event provides the mechanical energy for the myosin head power stroke during cross-bridge cycling?',
          options: [
            'Release of inorganic phosphate (Pi) and ADP from the myosin head',
            'Binding of a new ATP molecule to the myosin ATPase site',
            'Hydrolysis of ATP into ADP and Pi',
            'Active transport of calcium back into the sarcoplasmic reticulum',
          ],
          correctIndex: 0,
          explanation: 'The release of inorganic phosphate (Pi) triggers the conformational power stroke of the myosin head, pulling the thin filament toward the center of the sarcomere (M line).',
        },
      ],
    },
    {
      id: 'game-beg-7055',
      studentId: 'XXX7055',
      studentName: 'B. E. G.',
      studentSection: '1101',
      sloText: 'Synthesize the fundamental homeostatic mechanisms that unify all organ systems in Human Anatomy & Physiology I.',
      hapsCode: 'AP-19-A-07-01',
      hapsNominal: 'Homeostatic mechanisms and organ systems integration',
      gameTitle: 'Nexus A&P: Homeostasis Master Game',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/908cef3a-e588-4668-a426-73b369b1f632?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'Nexus A&P: An interactive homeostatic crisis and system balancing game testing mastery of negative feedback loops, set points, physiological sensors, integrators, and effectors across organ systems.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-09-20',
      questions: [
        {
          question: 'In homeostatic feedback mechanisms, what is the key functional distinction between negative feedback and positive feedback?',
          options: [
            'Negative feedback counteracts deviations from a set point to restore equilibrium, while positive feedback amplifies deviations toward a specific endpoint',
            'Negative feedback always decreases blood pressure, while positive feedback increases heart rate',
            'Negative feedback occurs only in endocrine glands, while positive feedback is restricted to neurons',
            'Negative feedback causes organ dysfunction, while positive feedback produces homeostatic adaptation',
          ],
          correctIndex: 0,
          explanation: 'Negative feedback loops reverse any divergence from the physiological set point to maintain stability, whereas positive feedback enhances the stimulus to complete a definitive physiological event (e.g., labor contractions or blood clotting).',
        },
        {
          question: 'Which sequence correctly represents the flow of information through a canonical homeostatic control system?',
          options: [
            'Receptor (sensor) → Afferent pathway → Control center (integrator) → Efferent pathway → Effector',
            'Effector → Efferent pathway → Control center → Afferent pathway → Receptor',
            'Control center → Receptor → Afferent pathway → Effector → Efferent pathway',
            'Stimulus → Effector → Afferent pathway → Control center → Response',
          ],
          correctIndex: 0,
          explanation: 'Sensory receptors detect changes in a regulated variable and send signals along afferent pathways to the control center, which determines the set point and coordinates effector responses via efferent pathways.',
        },
        {
          question: 'Which of the following is the primary control center for regulating core body temperature in the human body?',
          options: [
            'Hypothalamus',
            'Medulla oblongata',
            'Adrenal cortex',
            'Thalamus',
          ],
          correctIndex: 0,
          explanation: 'The preoptic and anterior regions of the hypothalamus act as the primary biological thermostat, receiving thermoreceptor input and directing cutaneous vasodilation, sweating, shivering, or vasoconstriction.',
        },
      ],
    },
    {
      id: 'game-zs-1836',
      studentId: 'XXX1836',
      studentName: 'Z. S.',
      studentSection: '1201',
      sloText: 'Define resting membrane potential (RMP) and explain how the Na+/K+ ATPase pump maintains it.',
      hapsCode: 'AP-19-H-04-01',
      hapsNominal: 'Resting membrane potential & neural reflex arc',
      gameTitle: 'Action Potential Odyssey: The Neural Reflex Arc',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/6c2c6d3c-510d-4e07-bbb5-14c22ba608bc?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'Action Potential Odyssey: The Neural Reflex Arc — Master neurophysiology, resting membrane potential dynamics, the Na+/K+ ATPase pump, action potential propagation, and somatic reflex arcs in an interactive educational adventure.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-10-04',
      questions: [
        {
          question: 'What is the primary role of the Na+/K+ ATPase electrogenic pump in establishing and maintaining the neuronal resting membrane potential (RMP)?',
          options: [
            'It pumps 3 Na+ ions out of the cell for every 2 K+ ions pumped in against their electrochemical gradients, utilizing ATP hydrolysis',
            'It moves 3 K+ ions out and 2 Na+ ions into the cell down their chemical gradients without ATP',
            'It actively exchanges equal amounts of Na+ and K+ across the axolemma',
            'It pumps Ca2+ into the synaptic cleft to initiate vesicular exocytosis',
          ],
          correctIndex: 0,
          explanation: 'The Na+/K+ ATPase pump exports 3 Na+ ions and imports 2 K+ ions per ATP consumed, maintaining negative intracellular charge relative to extracellular fluid and preserving chemical concentration gradients.',
        },
        {
          question: 'Which sequence correctly depicts the five essential anatomical components of a somatic reflex arc?',
          options: [
            'Sensory receptor → Sensory (afferent) neuron → Integrating center → Motor (efferent) neuron → Effector',
            'Motor neuron → Effector → Integrating center → Sensory neuron → Receptor',
            'Integrating center → Receptor → Afferent neuron → Efferent neuron → Effector',
            'Effector → Receptor → Sensory neuron → Motor neuron → Integrating center',
          ],
          correctIndex: 0,
          explanation: 'A classical reflex arc begins with a sensory receptor detecting a stimulus, relaying action potentials via an afferent neuron to an integrating center (CNS), which directs motor output along an efferent neuron to the effector organ.',
        },
        {
          question: 'During the depolarization phase of an action potential along an axon, which voltage-gated ion channels rapidly open?',
          options: [
            'Voltage-gated Na+ channels',
            'Voltage-gated K+ channels',
            'Chemically-gated Cl- channels',
            'Mechanically-gated Ca2+ channels',
          ],
          correctIndex: 0,
          explanation: 'When threshold voltage (~ -55 mV) is reached at the axon hillock/initial segment, voltage-gated Na+ channels rapidly open, allowing Na+ influx to drive the membrane potential toward +30 mV.',
        },
      ],
    },
    {
      id: 'game-kst-7808',
      studentId: 'XXX7808',
      studentName: 'K. S. T.',
      studentSection: '1101',
      sloText: 'Define the genetic code, transcription, and translation, detailing how genetic information directs protein synthesis.',
      hapsCode: 'AP-19-C-14-01',
      hapsNominal: 'Genetic code, transcription & translation',
      gameTitle: 'Code of Life: The Protein Synthesis Engine',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/aaf819ff-bcc8-4bc6-840d-fbcb43daa183?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Code of Life: The Protein Synthesis Engine — Interactive molecular biology simulator guiding students through DNA transcription, mRNA processing, codon-anticodon pairing, and ribosomal translation into functional polypeptide chains.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-11-28',
      questions: [
        {
          question: 'During transcription in the cell nucleus, which enzyme synthesizes a complementary mRNA strand from the DNA template strand?',
          options: [
            'RNA polymerase',
            'DNA ligase',
            'Ribosomal peptidyl transferase',
            'Helicase',
          ],
          correctIndex: 0,
          explanation: 'RNA polymerase unwinds the DNA double helix at the promoter region and polymerizes ribonucleotides complementary to the DNA template strand to form mRNA.',
        },
        {
          question: 'Which RNA molecule carries specific amino acids to the ribosome and pairs its anticodon with the complementary mRNA codon during translation?',
          options: [
            'Transfer RNA (tRNA)',
            'Messenger RNA (mRNA)',
            'Ribosomal RNA (rRNA)',
            'Small nuclear RNA (snRNA)',
          ],
          correctIndex: 0,
          explanation: 'Transfer RNA (tRNA) acts as the molecular adaptor, matching its three-base anticodon with the mRNA codon at the ribosome while delivering the corresponding amino acid to the growing polypeptide.',
        },
        {
          question: 'What is the universal start codon on mRNA that initiates translation and codes for the amino acid methionine?',
          options: [
            'AUG',
            'UAA',
            'UAG',
            'UGA',
          ],
          correctIndex: 0,
          explanation: 'AUG serves as the start codon signaling the ribosome to begin polypeptide synthesis with methionine, whereas UAA, UAG, and UGA are stop codons that terminate translation.',
        },
      ],
    },
    {
      id: 'game-da-9456',
      studentId: 'XXX9456',
      studentName: 'D. A.',
      studentSection: '1201',
      sloText: 'Synthesize the fundamental homeostatic mechanisms that unify all organ systems in Human Anatomy & Physiology I.',
      hapsCode: 'AP-19-A-07-01',
      hapsNominal: 'Pulmonary & systemic cardiovascular circuits',
      gameTitle: 'Pulse Lab',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/6e9334d9-760a-4662-8bf4-811dd7cad3dc?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Pulse Lab — Interactive cardiovascular pathway simulator navigating a single red blood cell through the pulmonary and systemic circuits, heart chambers, valves, and gas-exchange capillary beds.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-03',
      questions: [
        {
          question: 'When a deoxygenated red blood cell leaves the right atrium en route to the right ventricle, which heart valve must it pass through?',
          options: [
            'Tricuspid (right atrioventricular) valve',
            'Bicuspid (mitral) valve',
            'Pulmonary semilunar valve',
            'Aortic semilunar valve',
          ],
          correctIndex: 0,
          explanation: 'Blood flows from the right atrium into the right ventricle through the tricuspid (right AV) valve, preventing backflow during ventricular systole.',
        },
        {
          question: 'After picking up oxygen in the pulmonary capillaries of the lungs, through which vessels does the oxygenated red blood cell return to the left atrium?',
          options: [
            'Pulmonary veins',
            'Pulmonary arteries',
            'Superior and inferior vena cavae',
            'Coronary sinus',
          ],
          correctIndex: 0,
          explanation: 'Four pulmonary veins carry oxygen-rich blood from the lungs directly into the left atrium to begin the systemic circuit.',
        },
        {
          question: 'Which heart chamber generates the highest systolic pressure to propel an oxygenated red blood cell through the aortic semilunar valve into the systemic circuit?',
          options: [
            'Left ventricle',
            'Right ventricle',
            'Left atrium',
            'Right atrium',
          ],
          correctIndex: 0,
          explanation: 'The thick muscular wall of the left ventricle produces high pressure to pump oxygenated blood through the aorta to all systemic body tissues.',
        },
      ],
    },
    {
      id: 'game-sgh-5965',
      studentId: 'XXX5965',
      studentName: 'S. G. H.',
      studentSection: '1101',
      sloText: 'Compare and contrast lipids (triglycerides, phospholipids, steroids) in molecular structure and cellular roles.',
      hapsCode: 'AP-19-C-04-04',
      hapsNominal: 'Lipids: triglycerides, phospholipids & steroids',
      gameTitle: 'Lipid Matrix',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/9d9334cd-4b6c-4dc8-915c-9d4a7d4bacd0?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Lipid Matrix — Interactive A&P I biochemistry challenge comparing triglycerides, amphipathic phospholipids, and four-ring steroids across molecular architecture, membrane dynamics, energy storage, and endocrine signaling.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-02',
      questions: [
        {
          question: 'Which structural feature makes phospholipids uniquely suited to form the selectively permeable lipid bilayer of cellular plasma membranes?',
          options: [
            'They are amphipathic, possessing a hydrophilic phosphate head and two hydrophobic fatty acid tails',
            'They consist of four interlocking hydrocarbon rings that stack into rigid sheets',
            'They contain three nonpolar fatty acid chains attached to a glycerol backbone with no polar region',
            'They are fully water-soluble polymers linked by peptide bonds',
          ],
          correctIndex: 0,
          explanation: 'Phospholipids have a polar, hydrophilic phosphate-containing head that faces aqueous environments and two nonpolar, hydrophobic fatty acid tails that face inward to form the bilayer core.',
        },
        {
          question: 'What is the primary molecular composition and physiological role of triglycerides (neutral fats) in the human body?',
          options: [
            'One glycerol molecule esterified to three fatty acids; long-term energy storage, insulation, and organ cushioning',
            'A four-ring carbon skeleton derived from cholesterol; direct synthesis of steroid hormones and bile salts',
            'A phosphate head with two fatty acids; forming intercellular tight junctions',
            'Chains of amino acids folded into alpha helices; catalyzing metabolic reactions',
          ],
          correctIndex: 0,
          explanation: 'Triglycerides are composed of glycerol linked to three fatty acid chains and serve as the body’s most concentrated form of stored metabolic energy, thermal insulation, and mechanical protection.',
        },
        {
          question: 'Which lipid class is defined by four fused carbon rings and serves as the precursor for steroid hormones, vitamin D, and bile salts?',
          options: [
            'Steroids (such as cholesterol)',
            'Triglycerides',
            'Phospholipids',
            'Eicosanoids',
          ],
          correctIndex: 0,
          explanation: 'Steroids share a characteristic four-ring carbon skeleton; cholesterol stabilizes plasma membrane fluidity and is the biochemical precursor to cortisol, sex hormones, vitamin D, and bile salts.',
        },
      ],
    },
    {
      id: 'game-rf-0234',
      studentId: 'XXX0234',
      studentName: 'R. F.',
      studentSection: '1101',
      sloText: 'Explain how chemical synaptic transmission occurs from presynaptic action potential to neurotransmitter release and postsynaptic response.',
      hapsCode: 'AP-19-H-08-04',
      hapsNominal: 'Chemical synaptic transmission & postsynaptic response',
      gameTitle: 'The Synapse Mission',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/9322ad13-65a6-4d04-899f-ef97beca9f9f?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'The Synapse Mission — Interactive neurophysiology mission guiding students through presynaptic action potential arrival, voltage-gated calcium influx, vesicular exocytosis, neurotransmitter binding, postsynaptic potentials (EPSPs/IPSPs), and synaptic clearance.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-02',
      questions: [
        {
          question: 'When a presynaptic action potential arrives at the synaptic end bulb, which ion influx directly triggers synaptic vesicles to fuse with the presynaptic membrane?',
          options: [
            'Calcium ions (Ca²⁺) entering through voltage-gated Ca²⁺ channels',
            'Potassium ions (K⁺) exiting through leak channels',
            'Chloride ions (Cl⁻) entering through ligand-gated channels',
            'Magnesium ions (Mg²⁺) pumped by ATPase',
          ],
          correctIndex: 0,
          explanation: 'Depolarization of the axon terminal opens voltage-gated Ca²⁺ channels; Ca²⁺ influx activates SNARE/synaptotagmin complexes to drive exocytosis of neurotransmitter into the synaptic cleft.',
        },
        {
          question: 'How does an excitatory neurotransmitter produce an excitatory postsynaptic potential (EPSP) on the postsynaptic neuron?',
          options: [
            'By binding ligand-gated channels that allow net Na⁺ influx, depolarizing the postsynaptic membrane closer to threshold',
            'By opening voltage-gated Ca²⁺ channels in the myelin sheath',
            'By causing Cl⁻ influx or K⁺ efflux that hyperpolarizes the membrane away from threshold',
            'By permanently blocking the Na⁺/K⁺ ATPase pump',
          ],
          correctIndex: 0,
          explanation: 'Binding of an excitatory neurotransmitter opens chemically-gated cation channels, permitting net Na⁺ influx that locally depolarizes the postsynaptic membrane (EPSP).',
        },
        {
          question: 'Which three physiological mechanisms terminate neurotransmitter signaling in the synaptic cleft so the synapse can reset?',
          options: [
            'Enzymatic degradation, presynaptic reuptake (or glial uptake), and diffusion away from the cleft',
            'Myelination, saltatory conduction, and osmotic lysis',
            'Mitosis, phagocytosis by erythrocytes, and active bone resorption',
            'Refractory inactivation of the synaptic cleft fluid',
          ],
          correctIndex: 0,
          explanation: 'Synaptic signals end rapidly as neurotransmitters are broken down by enzymes (e.g., acetylcholinesterase), transported back into presynaptic terminals or astrocytes, or diffuse away from postsynaptic receptors.',
        },
      ],
    },
    {
      id: 'game-mas-0125',
      studentId: 'XXX0125',
      studentName: 'M. A. S.',
      studentSection: '1101',
      sloText: 'Describe the sequence of events involved in excitation-contraction coupling and the cross-bridge cycle of skeletal muscle contraction.',
      hapsCode: 'AP-19-G-04-02',
      hapsNominal: 'Excitation-contraction coupling & cross-bridge cycle',
      gameTitle: 'Brio Bridge Lab',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/2de37ee8-26e5-4724-8d68-32ec259e12f5?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'Brio Bridge Lab — Interactive skeletal muscle physiology simulator testing excitation-contraction coupling, T-tubule signaling, sarcoplasmic reticulum Ca²⁺ release, troponin-tropomyosin shifting, and ATP-driven myosin cross-bridge cycling.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-03',
      questions: [
        {
          question: 'During excitation-contraction coupling in a skeletal muscle fiber, what triggers the sarcoplasmic reticulum to release stored Ca²⁺ ions into the sarcoplasm?',
          options: [
            'Propagation of an action potential down the T-tubules activating voltage-sensitive DHP receptors coupled to ryanodine release channels',
            'Direct diffusion of acetylcholine through the sarcolemma into the terminal cisternae',
            'Hydrolysis of glycogen into lactic acid inside the mitochondria',
            'Binding of myosin heads directly to Z-discs',
          ],
          correctIndex: 0,
          explanation: 'Action potentials travel into the muscle fiber via transverse (T) tubules, triggering ryanodine Ca²⁺ release channels in the terminal cisternae of the sarcoplasmic reticulum to flood the sarcoplasm with Ca²⁺.',
        },
        {
          question: 'In the cross-bridge cycle, what specific molecular event allows a myosin head to detach from actin after completing its power stroke?',
          options: [
            'Binding of a new ATP molecule to the myosin head',
            'Release of inorganic phosphate (Pi) from myosin',
            'Binding of Ca²⁺ ions to troponin C',
            'Influx of Na⁺ ions across the motor end plate',
          ],
          correctIndex: 0,
          explanation: 'Binding of a fresh ATP molecule weakens the affinity of myosin for actin, causing cross-bridge detachment; ATP hydrolysis then re-cocks the myosin head for the next cycle.',
        },
        {
          question: 'How does the skeletal muscle fiber relax once motor neuron stimulation ceases?',
          options: [
            'Ca²⁺-ATPase (SERCA) pumps actively transport Ca²⁺ back into the sarcoplasmic reticulum, allowing tropomyosin to re-cover actin binding sites',
            'Acetylcholine accumulates permanently in the synaptic cleft to block cross-bridges',
            'Myosin filaments shorten until they pull free of the M-line',
            'Troponin permanently degrades into free amino acids',
          ],
          correctIndex: 0,
          explanation: 'When neural impulses stop, SERCA pumps actively sequester Ca²⁺ back into the sarcoplasmic reticulum, causing troponin to release Ca²⁺ and tropomyosin to slide back over actin’s myosin-binding sites.',
        },
      ],
    },
    {
      id: 'game-snr-5287',
      studentId: 'XXX5287',
      studentName: 'S. N. R.',
      studentSection: '1101',
      sloText: 'Design and model an interactive Google AI Studio learning game architecture that tests student mastery of complex A&P I homeostatic loops.',
      hapsCode: 'AP-19-C-07-01',
      hapsNominal: 'Homeostatic feedback loops & physiological regulation',
      gameTitle: 'HomeoLab',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/f8804247-3b38-4fd3-8155-3e41fd7b8685?fullscreenApplet=true&showAssistant=true&showPreview=true',
      geminiPrompt: 'HomeoLab — Interactive A&P I homeostatic laboratory challenging students to stabilize regulated physiological variables through negative and positive feedback loops, sensors, integrators, and autonomic/endocrine effectors.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-04',
      questions: [
        {
          question: 'In a physiological homeostatic control loop, which component compares incoming afferent information against the physiological set point and coordinates corrective commands?',
          options: [
            'Control center (integrating center)',
            'Sensory receptor',
            'Effector organ',
            'Regulated variable',
          ],
          correctIndex: 0,
          explanation: 'The control center (often the hypothalamus, brainstem, or an endocrine gland) evaluates afferent sensor signals relative to the set point and dispatches efferent commands to effectors.',
        },
        {
          question: 'Why is negative feedback the predominant regulatory strategy for maintaining internal physiological homeostasis across human organ systems?',
          options: [
            'It opposes deviations from the set point to restore stability and keep variables within narrow physiological limits',
            'It continuously amplifies any initial change until a dramatic physiological endpoint occurs',
            'It eliminates the need for sensory receptors or efferent pathways',
            'It prevents organ systems from communicating with each other',
          ],
          correctIndex: 0,
          explanation: 'Negative feedback mechanisms generate effector responses that counteract the original stimulus, stabilizing body temperature, blood pressure, blood glucose, and plasma calcium.',
        },
        {
          question: 'When core body temperature rises above normal during vigorous exercise, which coordinated autonomic effector responses restore thermal homeostasis?',
          options: [
            'Cutaneous vasodilation to increase surface heat loss and activation of eccrine sweat glands for evaporative cooling',
            'Cutaneous vasoconstriction and involuntary skeletal muscle shivering',
            'Increased thyroid hormone secretion to elevate basal metabolic heat production',
            'Decreased cardiac output and peripheral piloerection',
          ],
          correctIndex: 0,
          explanation: 'The hypothalamic heat-loss center triggers cutaneous vasodilation and eccrine sweating, allowing excess metabolic heat to dissipate from the body surface.',
        },
      ],
    },
    {
      id: 'game-dmc-5519',
      studentId: 'XXX5519',
      studentName: 'D. M. C.',
      studentSection: '1501',
      sloText: 'Analyze how the integumentary system interacts with the nervous, circulatory, and skeletal systems to maintain systemic homeostasis (Chapter 6).',
      hapsCode: 'AP-19-E-05-01',
      hapsNominal: 'Integumentary homeostasis & cross-system integration',
      gameTitle: 'HomeoLab: Integumentary Homeostasis',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://homeolab-integumentary-homeostasis.ai.studio/',
      geminiPrompt: 'HomeoLab: Integumentary Homeostasis — Interactive A&P I physiology lab investigating how the skin coordinates with dermal vasculature, autonomic nerves, cutaneous sensory receptors, and UV-driven vitamin D synthesis to support systemic homeostasis and skeletal health.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-05',
      questions: [
        {
          question: 'How does the integumentary system directly support the skeletal system in maintaining systemic calcium homeostasis?',
          options: [
            'Epidermal exposure to UV-B radiation initiates synthesis of vitamin D3 (cholecalciferol), which is activated into calcitriol to promote intestinal calcium absorption for bone mineralization',
            'Sebaceous glands secrete hydroxyapatite crystals directly into the bloodstream',
            'Keratinocytes convert collagen fibers into osteoclasts inside the hypodermis',
            'Melanocytes store parathyroid hormone for release during hypocalcemia',
          ],
          correctIndex: 0,
          explanation: 'UV-B light converts 7-dehydrocholesterol in the epidermis into cholecalciferol (vitamin D3), which the liver and kidneys convert to calcitriol so the small intestine can absorb dietary calcium for bone maintenance.',
        },
        {
          question: 'During cold exposure, how do the nervous and circulatory systems coordinate through the dermis to conserve core body heat?',
          options: [
            'Sympathetic adrenergic output triggers vasoconstriction of dermal arterioles, shunting warm blood away from the skin surface toward deep organs',
            'Parasympathetic fibers dilate superficial papillary capillaries to increase radiant heat loss',
            'Eccrine sweat glands increase water secretion across the stratum corneum',
            'Pacinian corpuscles directly generate metabolic heat via ATP hydrolysis',
          ],
          correctIndex: 0,
          explanation: 'Hypothalamic sympathetic outflow constricts dermal blood vessels, minimizing convective and radiant heat loss from the integument to preserve core temperature.',
        },
        {
          question: 'Which cutaneous sensory receptors in the dermis detect light touch and deep vibration/pressure respectively, relaying external stimuli to the nervous system?',
          options: [
            'Meissner (tactile) corpuscles for light touch and Pacinian (lamellar) corpuscles for deep pressure and high-frequency vibration',
            'Osteocytes for light touch and chondrocytes for deep pressure',
            'Apocrine glands for light touch and sebaceous glands for vibration',
            'Erythrocytes for light touch and platelets for vibration',
          ],
          correctIndex: 0,
          explanation: 'Meissner corpuscles in the dermal papillae sense fine light touch, whereas deeply situated Pacinian (lamellar) corpuscles detect deep pressure and vibration.',
        },
      ],
    },
    {
      id: 'game-aag-4134',
      studentId: 'XXX4134',
      studentName: 'A. A. G.',
      studentSection: '1501',
      sloText: 'Trace the generation, propagation, and synaptic transmission of an action potential from sensory receptor to central processing and motor response (Chapters 10 & 11).',
      hapsCode: 'AP-19-H-07-07',
      hapsNominal: 'Action potential generation, propagation & neural pathways',
      gameTitle: 'PhysioHero: Action Potential Pathway Challenge',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/46bccaf7-5161-423f-9aee-470ca1716af7?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'PhysioHero: Action Potential Pathway Challenge — Interactive A&P I neurophysiology mission tracing depolarization, repolarization, refractory periods, saltatory conduction, and synaptic transmission from sensory receptor to motor effector.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-07',
      questions: [
        {
          question: 'Where on a multipolar neuron do graded potentials summate to reach threshold (~ -55 mV) and trigger an all-or-none action potential?',
          options: [
            'The trigger zone (axon hillock and initial segment)',
            'The tips of the distal dendrites',
            'The myelin internodes',
            'The Nissl bodies in the soma',
          ],
          correctIndex: 0,
          explanation: 'The axon hillock and initial segment contain a high density of voltage-gated Na⁺ channels, making them the trigger zone where summated graded potentials initiate an action potential.',
        },
        {
          question: 'Why does saltatory conduction propagate action potentials much faster along myelinated axons than continuous conduction along unmyelinated axons?',
          options: [
            'Myelin insulates internodes so current flows rapidly intracellularly and voltage-gated channels only regenerate the impulse at nodes of Ranvier',
            'Myelin increases membrane leakiness to Na⁺ along the entire axon length',
            'Saltatory conduction bypasses the need for voltage-gated Na⁺ channels completely',
            'Unmyelinated axons conduct impulses backward toward the dendrites',
          ],
          correctIndex: 0,
          explanation: 'Oligodendrocyte or Schwann cell myelin sheaths prevent ion leakage across internodes, causing action potentials to leap node-to-node (saltatory conduction) at high speed.',
        },
        {
          question: 'Why can an action potential NOT be initiated during the absolute refractory period, even by a very strong stimulus?',
          options: [
            'Voltage-gated Na⁺ channels are either already open or locked in their inactivated state until the membrane repolarizes',
            'All extracellular Na⁺ ions have been permanently depleted',
            'Voltage-gated K⁺ channels are permanently sealed shut',
            'The Na⁺/K⁺ ATPase pump reverses direction and pumps Na⁺ inward',
          ],
          correctIndex: 0,
          explanation: 'During the absolute refractory period, inactivated voltage-gated Na⁺ channels cannot reopen until repolarization resets their inactivation gates, ensuring unidirectional propagation.',
        },
      ],
    },
    {
      id: 'game-eq-6640',
      studentId: 'XXX6640',
      studentName: 'E. Q.',
      studentSection: '1501',
      sloText: 'Describe the physiologically important properties of water (solvency, thermal stability, reactivity, lubrication).',
      hapsCode: 'AP-19-C-03-01',
      hapsNominal: 'Physiological properties of water (solvency, thermal stability, reactivity, lubrication)',
      gameTitle: 'AquaPhysio',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/30b1416f-8af8-4004-b4c1-451ac30b23da?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'AquaPhysio — Interactive A&P I physiology lab testing how water’s polarity, hydrogen bonding, universal solvency, high heat capacity, hydrolysis/dehydration reactivity, and serous/synovial lubrication sustain human homeostasis.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-07',
      questions: [
        {
          question: 'Which molecular property allows water to act as the body’s primary solvent for electrolytes, glucose, and amino acids in blood plasma?',
          options: [
            'Its polar covalent O–H bonds create partial positive and negative charges that form hydration shells around ions and polar solutes',
            'Its nonpolar fatty acid chains dissolve hydrophobic triglycerides directly',
            'Its rigid ionic lattice prevents solutes from dissociating',
            'Its complete lack of hydrogen bonding between neighboring water molecules',
          ],
          correctIndex: 0,
          explanation: 'Water’s bent polar structure allows it to surround charged ions and polar biomolecules with hydration spheres, keeping nutrients and electrolytes dissolved for transport and metabolism.',
        },
        {
          question: 'How does water’s high heat capacity and high heat of vaporization protect human tissues during intense exercise or environmental heat stress?',
          options: [
            'Hydrogen bonds absorb substantial thermal energy before temperature rises sharply, and evaporating sweat carries large amounts of heat away from the skin',
            'Water freezes inside dermal capillaries to cool the blood',
            'Water instantly boils at 37 °C to vent metabolic heat',
            'Water prevents all heat transfer between muscles and blood plasma',
          ],
          correctIndex: 0,
          explanation: 'Extensive hydrogen bonding gives water high thermal stability and heat of vaporization, buffering core body temperature and enabling effective evaporative cooling via eccrine sweating.',
        },
        {
          question: 'In biochemical reactivity, how does water participate in the enzymatic digestion of large dietary polymers (such as proteins or disaccharides) into absorbable monomers?',
          options: [
            'Hydrolysis reactions add a water molecule across a covalent bond to cleave the polymer into smaller subunits',
            'Dehydration synthesis removes water to break polymers apart',
            'Water acts purely as an inert bystander that never enters chemical reactions',
            'Water converts covalent bonds into nuclear bonds',
          ],
          correctIndex: 0,
          explanation: 'During hydrolysis, digestive enzymes use water as a reactant to break covalent bonds between monomers, whereas dehydration synthesis removes water to build macromolecules.',
        },
      ],
    },
    {
      id: 'game-dd-8925',
      studentId: 'XXX8925',
      studentName: 'D. D.',
      studentSection: '1201',
      sloText: 'Evaluate how the structural classification of joints directly dictates mobility, stability, and susceptibility to clinical pathology (Chapter 8).',
      hapsCode: 'AP-19-F-08-01',
      hapsNominal: 'Joint structural classification, mobility-stability tradeoff & pathology',
      gameTitle: 'PhysioHero: Ancient Joints',
      gameType: 'clinical-scenario',
      aiStudioUrl: 'https://aistudio.google.com/apps/2b752bc4-dc58-4693-b4ae-3502f55c9bc5?showAssistant=true&showPreview=true&fullscreenApplet=true',
      geminiPrompt: 'PhysioHero: Ancient Joints — Interactive Chapter 8 arthrology adventure evaluating fibrous, cartilaginous, and synovial joint structures, degrees of freedom, stability vs. mobility tradeoffs, and clinical joint disorders.',
      status: 'submitted',
      extraCreditScore: 100,
      submittedAt: '2026-12-07',
      questions: [
        {
          question: 'Which structural class of joints provides the highest mechanical stability and zero movement (synarthrosis), exemplified by cranial sutures?',
          options: [
            'Fibrous joints',
            'Synovial ball-and-socket joints',
            'Synovial hinge joints',
            'Synovial condyloid joints',
          ],
          correctIndex: 0,
          explanation: 'Fibrous joints bind bones tightly with dense regular connective tissue and lack a joint cavity, maximizing structural stability at the expense of mobility.',
        },
        {
          question: 'Why is the glenohumeral (shoulder) joint far more prone to dislocation than the coxal (hip) joint, even though both are multiaxial ball-and-socket synovial joints?',
          options: [
            'The shoulder has a shallow glenoid cavity and looser joint capsule prioritizing wide range of motion over deep bony stability',
            'The shoulder lacks hyaline articular cartilage and synovial fluid',
            'The hip joint is a fibrous synarthrosis with no synovial cavity',
            'The shoulder is stabilized exclusively by bone-to-bone sutures',
          ],
          correctIndex: 0,
          explanation: 'The classic mobility-stability tradeoff means the shallow glenoid fossa and relaxed capsule of the shoulder permit exceptional freedom of movement but reduce bony containment compared to the deep acetabulum of the hip.',
        },
        {
          question: 'Which cartilaginous joint type unites bones via a compressible pad of fibrocartilage to allow slight movement (amphiarthrosis), as seen in intervertebral discs and the pubic symphysis?',
          options: [
            'Symphysis',
            'Synchondrosis',
            'Gomphosis',
            'Syndesmosis',
          ],
          correctIndex: 0,
          explanation: 'Symphyses join bones with resilient fibrocartilage pads, balancing shock absorption and strength with slight amphiarthrotic flexibility.',
        },
      ],
    },
  ];
}

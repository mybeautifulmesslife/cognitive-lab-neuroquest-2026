const stages = [
  {
    "id": 1,
    "title": "Goal formation",
    "process": "Establish the intention and select a task rule: what am I trying to accomplish?",
    "systems": "Prefrontal cognitive-control systems and their interactions with other regions.",
    "evidence": "The prefrontal cortex contributes to keeping relevant goals available and guiding behavior toward them; this is a distributed control account rather than an exclusive goal-formation center [R1].",
    "scenario": "The student decides to write the introduction of a psychology paper using the professor's prompt.",
    "limit": "No unique goal-formation center, causal sequence, or activity measurement is implied.",
    "visual": "Broad lateral prefrontal markers on both views; a label describes distributed goal-directed control.",
    "zones": [
      "A"
    ],
    "hidden": "",
    "refs": [
      "R1"
    ]
  },
  {
    "id": 2,
    "title": "Goal maintenance",
    "process": "Keep the current purpose and relevant instructions available while working.",
    "systems": "Prefrontal control and task-relevant representational systems, which vary with the information being maintained.",
    "evidence": "Working memory supports temporary use of information not immediately available in the environment. A review describes evidence for distributed representations in sensory, semantic or motor systems, with prefrontal contributions to prioritizing them [R2].",
    "scenario": "The student holds the thesis, assignment constraint and current sentence in mind while drafting.",
    "limit": "Working memory is not a single storage compartment or necessarily continuously active in every relevant region.",
    "visual": "Approximate lateral prefrontal, parietal and task-relevant sensory markers on both views; no single working-memory center.",
    "zones": [
      "A",
      "C"
    ],
    "hidden": "",
    "refs": [
      "R2"
    ]
  },
  {
    "id": 3,
    "title": "Sustained task-directed attention",
    "process": "Keep selecting what matters for the task and resist competing information.",
    "systems": "Dorsal attention and task-control networks, including broad frontal and parietal regions.",
    "evidence": "Dorsal attention regions help select goal-relevant information [R3, R4]. A cingulo-opercular network has been associated with stable task-set control [R5]. R6 is a perspective on cognitive stability and flexibility, not evidence for specific neural localization.",
    "scenario": "The student reads a source and returns to the paragraph while ignoring ordinary background activity.",
    "limit": "The dorsal attention network is particularly studied in attention selection; it is not the sole substrate of sustained attention. These studies do not measure the student's brain.",
    "visual": "Approximate frontal eye field, superior parietal and intraparietal territories; label medial frontal/anterior cingulate and anterior insula as hidden or not reliably visible on a lateral view.",
    "zones": [
      "B",
      "C"
    ],
    "hidden": "Anterior cingulate / medial frontal cortex and anterior insula are not visible in this view.",
    "refs": [
      "R3",
      "R4",
      "R5",
      "R6"
    ]
  },
  {
    "id": 4,
    "title": "Interruption detection",
    "process": "Notice a competing sensory event that may matter.",
    "systems": "Sensory processing and reorienting attention systems; classic ventral attention network is right-hemisphere dominant, including ventral frontal and temporoparietal regions [R3, R4].",
    "evidence": "An unexpected, behaviorally relevant event can engage the mainly right-sided ventral attention network alongside sensory areas [R3, R4]. Detection alone does not require switching tasks.",
    "scenario": "A message notification appears on the screen. The learner may choose to attend to it.",
    "limit": "Not all notifications trigger the same reaction; no exact activation or mandatory salience response is implied. VAN is not interchangeable with the salience network.",
    "visual": "Emphasize the right temporoparietal junction and ventral frontal territories on the right-hemisphere view (screen left); add a task-relevant sensory marker if appropriate. Do not imply that other areas are inactive.",
    "zones": [
      "D",
      "E"
    ],
    "hidden": "",
    "refs": [
      "R3",
      "R4"
    ]
  },
  {
    "id": 5,
    "title": "Attentional reorientation and competing demands",
    "process": "Reassign priority when a competing event becomes relevant.",
    "systems": "Interacting dorsal and ventral attention systems and task-control networks.",
    "evidence": "Attention may shift while a person evaluates competing demands. Reorientation overlaps with detection and switching; dorsal and ventral attention systems interact [R4]. R6 supports discussion of cognitive stability versus flexibility, not a particular neural mapping.",
    "scenario": "The student decides the message needs a response now rather than later.",
    "limit": "Detection and reorientation can overlap. A person can ignore a notification, defer it or respond immediately; the five or ten stages are not universal.",
    "visual": "Right temporoparietal and ventral frontal markers plus approximate dorsal attention regions on both views.",
    "zones": [
      "B",
      "C",
      "D",
      "E"
    ],
    "hidden": "",
    "refs": [
      "R4",
      "R6"
    ]
  },
  {
    "id": 6,
    "title": "Goal suspension and optional cue encoding",
    "process": "Temporarily set aside the original task. If time permits, record where to return.",
    "systems": "Distributed working-memory, attention and control systems in general; do not attribute the act of writing a reminder to a specific neural location.",
    "evidence": "Noting relevant contextual cues before leaving a task may help later retrieval in some settings [R7, R8]. Writing a reminder is one form of cognitive offloading [R9]. R7 is a cognitive model and R8 is behavioral research; neither localizes the process in the brain.",
    "scenario": "Optional fictional reminder: Task: psychology paper introduction; stopping point: thesis drafted, source summary pending; next action: reread the source abstract and write one sentence.",
    "limit": "A cue may be incomplete, inaccurate or unavailable. The original Resume Card app has not been tested in these studies; this is a proposed design application. The scenario also permits immediate interruption without a cue.",
    "visual": "Show the external reminder card without a stage-specific highlighted neural region.",
    "zones": [],
    "hidden": "",
    "refs": [
      "R7",
      "R8",
      "R9"
    ]
  },
  {
    "id": 7,
    "title": "Task switching and engagement",
    "process": "Reconfigure the active task set and attend to the interrupting activity.",
    "systems": "Frontoparietal adaptive control, task-relevant sensory and response systems, and possible broader control systems.",
    "evidence": "Switching often incurs a behavioral cost in controlled tasks [R10]. Frontoparietal control regions are thought to contribute to reconfiguring task demands [R11]. R12 provides task-specific evidence of interference with visual working memory.",
    "scenario": "The student reads the message, formulates a reply and sends it.",
    "limit": "The earlier goal need not disappear or be erased. Different tasks involve differing networks and retention strategies.",
    "visual": "Approximate lateral prefrontal and parietal markers; show current task changes without numerical activation.",
    "zones": [
      "A",
      "C"
    ],
    "hidden": "",
    "refs": [
      "R10",
      "R11",
      "R12"
    ]
  },
  {
    "id": 8,
    "title": "Disengagement and reorientation",
    "process": "Stop prioritizing the interrupting task and redirect attention toward the earlier goal.",
    "systems": "Attention and cognitive-control systems; working-memory representations.",
    "evidence": "After an interruption, attention may need to be refocused on the original information. R13 examines refocusing within visual working memory after arithmetic interruptions and relates interrupting-task demands to oscillatory measures. It does not establish how a person disengages from an interrupting activity.",
    "scenario": "The student closes the message and returns to the document.",
    "limit": "Scalp EEG rhythms cannot be directly equated with specific brain-region activation, and their timing is not a template for browser animations. Returning may begin before the interrupting task is fully finished.",
    "visual": "Broad lateral prefrontal and parietal markers as an illustrative synthesis; do not map EEG frequencies to anatomical locations.",
    "zones": [
      "A",
      "C"
    ],
    "hidden": "",
    "refs": [
      "R13"
    ]
  },
  {
    "id": 9,
    "title": "Context reconstruction",
    "process": "Recover the intended task, relevant information, stopping point and what should happen next.",
    "systems": "Prefrontal control and relevant representational systems; memory retrieval involves additional systems not fully visible on a lateral surface.",
    "evidence": "Contextual cues can aid retrieval of a suspended goal in some task settings [R7, R8]. A visual-memory experiment found evidence consistent with reactivation of task-relevant representations after interruption [R12].",
    "scenario": "Without cue: the student inspects the document and tries to reconstruct the next action. With cue: the earlier stopping note is visible; the student checks it against the actual document.",
    "limit": "These experiments did not examine essay writing or Resume Card. A saved cue does not guarantee successful retrieval or faster resumption.",
    "visual": "Approximate lateral prefrontal, parietal and task-relevant sensory areas; use identical brain markers in both cue conditions. Do not highlight the hippocampus without a supporting source.",
    "zones": [
      "A",
      "C"
    ],
    "hidden": "",
    "refs": [
      "R7",
      "R8",
      "R12"
    ]
  },
  {
    "id": 10,
    "title": "Task resumption and monitoring",
    "process": "Select a next action and compare it with the intended goal; correct course if needed.",
    "systems": "Distributed cognitive-control systems, including frontal/parietal networks. Medial control regions may be discussed but must not be projected onto the lateral surface.",
    "evidence": "Frontal and parietal control systems contribute to goal-directed action and flexible adjustments [R1, R5, R11]. Medial frontal/ anterior cingulate contributions to monitoring may be described cautiously; the exact activity of the fictional student is unknown.",
    "scenario": "The student checks the assignment prompt, rereads the relevant source and writes the next sentence.",
    "limit": "No score, timer, verified behavior improvement or clinical interpretation is produced. In the cue comparison, neither path is portrayed as guaranteed success or failure. Resumption is not automatically complete when the next action is chosen.",
    "visual": "Approximate lateral prefrontal and parietal areas; describe medial frontal/anterior cingulate as hidden rather than painting it onto the exposed cortical surface. Allow a return to context reconstruction.",
    "zones": [
      "A",
      "C"
    ],
    "hidden": "Medial frontal / anterior cingulate regions are not visible in this view.",
    "refs": [
      "R1",
      "R5",
      "R11"
    ]
  }
];
const sources = [
  {
    "id": "R1",
    "text": "Miller, E. K., & Cohen, J. D. (2001). An integrative theory of prefrontal cortex function. Annual Review of Neuroscience, 24, 167–202. https://doi.org/10.1146/annurev.neuro.24.1.167 — theoretical review of goal-directed cognitive control.",
    "url": "https://doi.org/10.1146/annurev.neuro.24.1.167"
  },
  {
    "id": "R2",
    "text": "D'Esposito, M., & Postle, B. R. (2015). The cognitive neuroscience of working memory. Annual Review of Psychology, 66, 115–142. https://doi.org/10.1146/annurev-psych-010814-015031 — review of distributed working-memory representations and control.",
    "url": "https://doi.org/10.1146/annurev-psych-010814-015031"
  },
  {
    "id": "R3",
    "text": "Corbetta, M., & Shulman, G. L. (2002). Control of goal-directed and stimulus-driven attention in the brain. Nature Reviews Neuroscience, 3, 201–215. https://doi.org/10.1038/nrn755 — foundational attention-network review.",
    "url": "https://doi.org/10.1038/nrn755"
  },
  {
    "id": "R4",
    "text": "Corbetta, M., Patel, G., & Shulman, G. L. (2008). The reorienting system of the human brain: From environment to theory of mind. Neuron, 58(3), 306–324. https://doi.org/10.1016/j.neuron.2008.04.017 — review, right-hemisphere dominance of the ventral reorienting system and coordinated attention networks. Open manuscript: https://pmc.ncbi.nlm.nih.gov/articles/PMC2441869/",
    "url": "https://doi.org/10.1016/j.neuron.2008.04.017"
  },
  {
    "id": "R5",
    "text": "Dosenbach, N. U. F., et al. (2007). Distinct brain networks for adaptive and stable task control in humans. Proceedings of the National Academy of Sciences, 104, 11073–11078. https://doi.org/10.1073/pnas.0704320104 — functional connectivity and adaptive/stable control network distinctions.",
    "url": "https://doi.org/10.1073/pnas.0704320104"
  },
  {
    "id": "R6",
    "text": "Egner, T. (2023). Principles of cognitive control over task focus and task switching. Nature Reviews Psychology, 2, 702–714. https://doi.org/10.1038/s44159-023-00234-4 — perspective on cognitive stability and flexibility; proposed architecture.",
    "url": "https://doi.org/10.1038/s44159-023-00234-4"
  },
  {
    "id": "R7",
    "text": "Altmann, E. M., & Trafton, J. G. (2002). Memory for goals: An activation-based model. Cognitive Science, 26(1), 39–83. https://doi.org/10.1207/s15516709cog2601_2 — computational model tested against behavioral puzzle data, not a neural-localization result.",
    "url": "https://doi.org/10.1207/s15516709cog2601_2"
  },
  {
    "id": "R8",
    "text": "Hodgetts, H. M., & Jones, D. M. (2006). Contextual cues aid recovery from interruption: The role of associative activation. Journal of Experimental Psychology: Learning, Memory, and Cognition, 32(5), 1120–1132. https://doi.org/10.1037/0278-7393.32.5.1120 — interrupted Tower of London problem-solving experiments; cue effects depend on experimental context.",
    "url": "https://doi.org/10.1037/0278-7393.32.5.1120"
  },
  {
    "id": "R9",
    "text": "Risko, E. F., & Gilbert, S. J. (2016). Cognitive offloading. Trends in Cognitive Sciences, 20(9), 676–688. https://doi.org/10.1016/j.tics.2016.07.002 — review of external actions and cognitive demands; does not validate Resume Card.",
    "url": "https://doi.org/10.1016/j.tics.2016.07.002"
  },
  {
    "id": "R10",
    "text": "Monsell, S. (2003). Task switching. Trends in Cognitive Sciences, 7(3), 134–140. https://doi.org/10.1016/S1364-6613(03)00028-7 — review of behavioral switch costs and task-set reconfiguration.",
    "url": "https://doi.org/10.1016/S1364-6613(03)00028-7"
  },
  {
    "id": "R11",
    "text": "Cole, M. W., et al. (2013). Multi-task connectivity reveals flexible hubs for adaptive task control. Nature Neuroscience, 16, 1348–1355. https://doi.org/10.1038/nn.3470 — functional-connectivity study of flexible frontoparietal hubs.",
    "url": "https://doi.org/10.1038/nn.3470"
  },
  {
    "id": "R12",
    "text": "Clapp, W. C., Rubens, M. T., & Gazzaley, A. (2010). Mechanisms of working memory disruption by external interference. Cerebral Cortex, 20(4), 859–872. https://doi.org/10.1093/cercor/bhp150 — EEG and fMRI experiments with visual working memory; not an essay-writing task.",
    "url": "https://doi.org/10.1093/cercor/bhp150"
  },
  {
    "id": "R13",
    "text": "Zickerick, B., Rösner, M., Sabo, M., & Schneider, D. (2021). How to refocus attention on working memory representations following interruptions—Evidence from frontal theta and posterior alpha oscillations. European Journal of Neuroscience, 54(11), 7820–7838. https://doi.org/10.1111/ejn.15506 — experimental EEG evidence from visual working memory with arithmetic interruptions, specific to the task and methods.",
    "url": "https://doi.org/10.1111/ejn.15506"
  },
  {
    "id": "A1",
    "text": "National Institute of Neurological Disorders and Stroke. Brain Basics: Know Your Brain. https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain — anatomical educational reference, not a source for the ten-stage framework.",
    "url": "https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain"
  }
];


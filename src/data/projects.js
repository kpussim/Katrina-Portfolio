// single source of truth for all projects & case studies

export const projects = [
    {
        id: 'porchlight',
        title: 'Porchlight',
        subtitle: 'Extreme-Weather Neighborhood Coordination & Alert Platform',
        categories: ['fullstack'],
        featured: true,
        statusBadge: 'In Progress • Final Sprint',
        tags: ['React', 'Vite', 'Firebase Auth', 'Firestore Rules', 'Mapbox', 'NWS API'],
        summary:
          'Full-stack community resilience app (final capstone sprint wrapping Dec 2026) featuring live National Weather Service banners, prioritized emergency alerts, helper coverage tracking, and ZIP-code chat channels.',
        githubUrl: '',
        liveUrl: 'https://youtu.be/kRdyuZLo9g8', // <-- Paste your live preview URL here
        caseStudy: {
          demoNote:
            'Active Capstone Build (Final Sprint — completing Dec 2026): Source code remains in a private university team repository until semester submission. Use the Live Preview link to test current features.',
          problem:
            'Neighbors lack a localized, verified way to request urgent supplies or emergency assistance and coordinate volunteer coverage during severe weather events.',
          architecture:
            'Built a React + Vite frontend backed by Firebase Firestore real-time listeners, Mapbox geospatial views, and an automated NWS weather banner with history logging.',
          highlights: [
            'Enforced Firebase Authentication, custom Firestore Security Rules, address/ZIP-code verification, and invite-code access controls.',
            'Designed real-time alert triage prioritizing Emergency Assistance requests with live helper acknowledgment counts and undo states.',
            'Resolved WebGL/Mapbox rendering constraints and strict Firestore rule validation under multi-user state updates.'
          ]
        }
      },
    {
      id: 'incidentbrief',
      title: 'IncidentBrief',
      subtitle: 'AI Incident Response Executive Translator',
      categories: ['security'],
      featured: true,
      tags: ['TypeScript', 'Gemini API', 'Incident Response', 'SOC / Log Triage'],
      summary:
        'AI-powered incident response tool built in Google AI Studio that translates raw SOC telemetry, security logs, and technical alerts into structured executive risk summaries.',
      githubUrl: 'https://github.com/kpussim/IncidentBrief',
      liveUrl: 'https://incidentbrief-incident-response-executive-transla.ai.studio',
      caseStudy: {
        problem:
          'During active security incidents, analysts lose critical response time rewriting technical log findings for non-technical stakeholders.',
        architecture:
          'Structured TypeScript and Gemini prompt-engineering pipeline deployed in Google AI Studio that parses technical artifacts into severity assessments, business impact, and remediation steps.',
        highlights: [
          'Standardizes technical SOC telemetry and alert indicators into clear executive summaries without losing root-cause accuracy.',
          'Built and deployed as part of the Google AI Professional Certificate (Nov 2026).'
        ]
      }
    },
    {
      id: 'veritas-career',
      title: 'Veritas Career',
      subtitle: 'Local-First AI Job Search & Skill-Gap Copilot',
      categories: ['fullstack'],
      featured: true,
      tags: ['TypeScript', 'Gemini API', 'Local-First Storage', 'Privacy-by-Design'],
      summary:
        'Local-first AI career app parsing resumes and job descriptions to generate tailored positioning and skill-gap analyses without storing personal data on external servers.',
      githubUrl: 'https://github.com/kpussim/Veritas-Career',
      liveUrl: 'https://veritas-career-local-first-ai-job-search-copilot.ai.studio',
      caseStudy: {
        problem:
          'Job seekers often upload sensitive personal resumes and career histories to third-party trackers with opaque data retention.',
        architecture:
          'Local-first TypeScript client storing user artifacts in browser storage while querying Gemini endpoints strictly on demand.',
        highlights: [
          'Zero external database persistence of user PII or resume drafts.',
          'Generates targeted skill-gap breakdowns and role positioning across Cybersecurity and Software Engineering tracks.'
        ]
      }
    },
    {
      id: 'litm-event-visualisation',
      title: 'LITM Event Visualisation',
      subtitle: 'Multi-City Event Discovery & RSVP Web Application',
      categories: ['fullstack'],
      featured: false,
      tags: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
      summary:
        'Cross-platform web app featuring user registration, city switching across six global locations (New York, San Diego, Tallinn, London, San Francisco, São Paulo), and real-time RSVP tracking.',
      githubUrl: 'https://github.com/kpussim/LITM-event-visualisation',
      liveUrl: '',
      caseStudy: {
        problem:
          'Event attendees need an intuitive way to browse location-specific gatherings, filter by city, and manage personal RSVP statuses in real time.',
        architecture:
          'Built with Flutter/Dart and backed by Firebase Authentication and Cloud Firestore batch seeding for instant multi-city event queries.',
        highlights: [
          'Implemented Firebase Authentication state persistence with seamless city-switching and live RSVP updates.',
          'Structured Firestore collections with batch data seeding across six international city hubs.'
        ]
      }
    },
    {
      id: 'network-defense-labs',
      title: 'Network Defense & Packet Forensics Labs',
      subtitle: 'Hyper-V Isolation, Traffic Analysis & Host Hardening',
      categories: ['security'],
      featured: false,
      tags: ['Windows Hyper-V', 'Wireshark / TShark', 'Nmap', 'Wazuh SIEM', 'NCL'],
      summary:
        'Hands-on defensive infrastructure labs covering packet capture forensics, firewall rule auditing, SIEM telemetry, and National Cyber League (NCL) triage.',
      githubUrl: 'https://github.com/kpussim/Cybersecurity-Lab-Writeups-Pace-',
      liveUrl: '',
      caseStudy: {
        problem:
          'Validating network defense controls and detecting anomalous traffic requires isolated, reproducible lab environments.',
        architecture:
          'Multi-VM Windows Hyper-V testbeds running IIS FTP services, pfSense/host firewalls, Nmap reconnaissance scans, and Wireshark/TShark captures.',
        highlights: [
          'Captured and filtered anomalous traffic patterns using TShark and Wireshark display filters.',
          'Configured SIEM log ingestion and alerting workflows in Wazuh alongside NCL incident response simulations.'
        ]
      }
    },
    {
      id: 'credit-risk-pipeline',
      title: 'Credit Risk Classification Pipeline',
      subtitle: 'End-to-End Supervised Machine Learning Pipeline',
      categories: ['ml'],
      featured: false,
      tags: ['Python', 'Scikit-Learn', 'Logistic Regression', 'Random Forest', 'SVM'],
      summary:
        'Predictive classification model evaluating loan applicant default risk across 1,000 records and 20 financial, demographic, and behavioral features.',
      githubUrl: 'https://github.com/kpussim/Credit-Risk-Classification-Using-Loan-Application-Data',
      liveUrl: '',
      caseStudy: {
        problem:
          'Evaluating borrower default risk on imbalanced credit datasets requires structured preprocessing and comparative model benchmarking to minimize high-cost false negatives.',
        architecture:
          'Modular Python pipeline handling feature encoding, train/test splitting, and side-by-side evaluation across Logistic Regression, Random Forest, and Support Vector Machine classifiers.',
        highlights: [
          'Benchmarked Logistic Regression (76.5% accuracy), Random Forest (77.0% accuracy), and SVM (76.0% accuracy) on the German Credit dataset.',
          'Built clean, reproducible preprocessing and metric reporting workflows in Python.'
        ]
      }
    }
  ];
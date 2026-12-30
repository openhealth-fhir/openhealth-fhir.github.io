export const content = {
  "en": {
    "title": "Open-source tools for health records",
    "description": "OpenHealth connects electronic medical records and personal health data through HL7 FHIR. Explore a sample chart or inspect a synthetic CT scan.",
    "demo": "Try the web demo",
    "browse": "Explore projects",
    "alt": "Open the imaging viewer showing a synthetic chest CT and 3D rib cage",
    "caption": "OpenHealth Web · Synthetic chest CT",
    "projects": "Projects",
    "notice": "For development only. Use synthetic data only. OpenHealth is not a certified medical device or a production EMR.",
    "contribute": "Contributing",
    "cards": [
      {
        "repo": "openhealth-web",
        "title": "OpenHealth Web",
        "description": "Browse charts, inspect FHIR resources and view DICOM images in a browser."
      },
      {
        "repo": "openhealth-macos-emr",
        "title": "EMR for macOS",
        "description": "Manage single-user charts with encrypted local storage."
      },
      {
        "repo": "openhealth-swift-imaging-viewer",
        "title": "SwiftUI viewer",
        "description": "Explore DICOM studies in a native SwiftUI viewer."
      },
      {
        "repo": "openhealth-lib-imaging",
        "title": "Imaging engine",
        "description": "Add DICOM and 3D rendering to web and Swift apps with Rust."
      },
      {
        "repo": "openhealth-domain",
        "title": "FHIR domain model",
        "description": "Model health records in Kotlin using HL7 FHIR."
      },
      {
        "repo": "openhealth-domain-code",
        "title": "Clinical terminology",
        "description": "Look up multilingual clinical codes and mappings for Korean systems."
      }
    ]
  },
  "ko": {
    "title": "건강 기록을 위한 오픈소스 도구",
    "description": "OpenHealth는 HL7 FHIR를 기반으로 전자의무기록과 개인 건강 정보를 연결합니다. 예시 차트를 열거나 합성 CT 영상을 살펴보세요.",
    "demo": "웹 데모 열기",
    "browse": "프로젝트 보기",
    "alt": "합성 흉부 CT 단면과 3D 흉곽을 보여 주는 영상 뷰어 열기",
    "caption": "OpenHealth Web · 합성 흉부 CT",
    "projects": "프로젝트",
    "notice": "개발용 프로젝트입니다. 합성 데이터만 사용하세요. 인증된 의료기기나 실사용 전자의무기록 시스템이 아닙니다.",
    "contribute": "기여 가이드",
    "cards": [
      {
        "repo": "openhealth-web",
        "title": "OpenHealth Web",
        "description": "브라우저에서 차트와 FHIR 리소스, DICOM 영상을 확인하세요."
      },
      {
        "repo": "openhealth-macos-emr",
        "title": "macOS 전자의무기록",
        "description": "개인용 차트를 Mac에 암호화해 저장하고 관리하세요."
      },
      {
        "repo": "openhealth-swift-imaging-viewer",
        "title": "SwiftUI 영상 뷰어",
        "description": "SwiftUI로 만든 뷰어에서 DICOM 검사를 살펴보세요."
      },
      {
        "repo": "openhealth-lib-imaging",
        "title": "의료 영상 엔진",
        "description": "Rust 기반 DICOM 및 3D 렌더링을 웹과 Swift 앱에 통합하세요."
      },
      {
        "repo": "openhealth-domain",
        "title": "FHIR 도메인 모델",
        "description": "HL7 FHIR 기반의 Kotlin 모델로 건강 기록을 표현하세요."
      },
      {
        "repo": "openhealth-domain-code",
        "title": "임상 용어",
        "description": "다국어 임상 코드와 국내 기존 시스템의 코드 매핑을 찾아보세요."
      }
    ]
  }
} as const

import {
  FiUsers, FiCpu, FiBook, FiCheckCircle, FiMonitor,
  FiList, FiBriefcase, FiPlayCircle, FiZap,
  FiShield, FiDatabase, FiKey, FiHome, FiGrid
} from "react-icons/fi";


export const SlidebarData = [
    {
    title: "MY PROJECTS",
    items: [
           { name: "Agents", key: "agents", icon: FiUsers },
           { name: "AI Models", key: "models", icon: FiCpu },
           { name: "Library", key: "library", icon: FiBook },
    ]
            
    },
    {
    title: "ORCHESTRATOR",
    items:[
      { name: "Published", key: "published", icon: FiCheckCircle },
      { name: "Machines", key: "machines", icon: FiMonitor },
      { name: "Queues", key: "queues", icon: FiList },
      { name: "Jobs", key: "jobs", icon: FiBriefcase },
      { name: "Executions", key: "executions", icon: FiPlayCircle },
      { name: "Triggers", key: "triggers", icon: FiZap },
      { name: "Vault", key: "vault", icon: FiShield },
      { name: "Knowledge Base", key: "knowledge", icon: FiDatabase },
      { name: "Key Store", key: "keystore", icon: FiKey },
           
    ]
    },
    {
        title: "ADMIN",
        items: [
        { name: "Tenant", key: "tenant", icon: FiHome },
        { name: "Integration", key: "integration", icon: FiGrid },
        ]
    }

]
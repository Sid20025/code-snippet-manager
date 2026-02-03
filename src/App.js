import { useState, useEffect } from "react";
import { Plus, Search, Copy, Trash2, Sparkles, FolderPlus, Tag, X, Check, Moon } from "lucide-react";

const LANGUAGES = ["JavaScript","Python","React","TypeScript","CSS","HTML","Java","C++","C#","Ruby","Go","Rust","PHP","Swift","Kotlin","SQL","Bash","JSON"];

const SAMPLE_FOLDERS = [
  { id: "f1", name: "React Snippets" },
  { id: "f2", name: "Backend Utils" },
  { id: "f3", name: "CSS Tricks" }
];

const SAMPLE_SNIPPETS = [
  {
    id: "s1", title: "useLocalStorage Hook", language: "React", folderId: "f1",
    tags: ["hooks", "storage", "reusable"],
    code: "function useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    const stored = localStorage.getItem(key);\n    return stored ? JSON.parse(stored) : initialValue;\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString()
  },
  {
    id: "s2", title: "Debounce Function", language: "JavaScript", folderId: "f2",
    tags: ["utility", "performance", "async"],
    code: "function debounce(func, wait) {\n  let timeout;\n  return function executedFunction(...args) {\n    const later = () => {\n      clearTimeout(timeout);\n      func(...args);\n    };\n    clearTimeout(timeout);\n    timeout = setTimeout(later, wait);\n  };\n}",
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "s3", title: "Flexbox Center Anything", language: "CSS", folderId: "f3",
    tags: ["layout", "flexbox", "centering"],
    code: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n  width: 100%;\n}\n\n.center-child {\n  display: flex;\n  place-items: center;\n}",
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 4).toISOString()
  },
  {
    id: "s4", title: "Python API Fetch", language: "Python", folderId: "f2",
    tags: ["api", "requests", "backend"],
    code: "import requests\n\ndef fetch_data(url, params=None, headers=None):\n    try:\n        response = requests.get(url, params=params, headers=headers)\n        response.raise_for_status()\n        return response.json()\n    except requests.exceptions.HTTPError as e:\n        print(f'HTTP Error: {e}')\n    except requests.exceptions.ConnectionError:\n        print('Connection Error')\n    except requests.exceptions.Timeout:\n        print('Request Timed Out')\n    return None",
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 6).toISOString()
  }
];

const load = (key, fallback) => {
  try {
    const s = localStorage.getItem(key);
    return s ? JSON.parse(s) : fallback;
  } catch { return fallback; }
};

function AddSnippetForm({ folders, onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [folderId, setFolderId] = useState(folders[0]?.id || "");
  const [tags, setTags] = useState("");
  const [code, setCode] = useState("");

  const handleAdd = () => {
    if (title.trim() && code.trim()) {
      onAdd({
        title: title.trim(),
        language,
        folderId,
        tags: tags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean),
        code: code.trim()
      });
    }
  };

  return (
    <div className="overflow-y-auto p-5 flex-1 space-y-4">
      <div>
        <label className="block text-xs text-gray-500 mb-1">Title</label>
        <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. useDebounce Hook" className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600" />
      </div>
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">Language</label>
          <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-600">
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">Folder</label>
          <select value={folderId} onChange={e => setFolderId(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-600">
            {folders.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs text-gray-500 mb-1">Tags (comma separated)</label>
        <input type="text" value={tags} onChange={e => setTags(e.target.value)} placeholder="e.g. hooks, reusable, utility" className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600" />
      </div>
      <div>
        <label className="block text-xs text-gray-500 mb-1">Code</label>
        <textarea value={code} onChange={e => setCode(e.target.value)} placeholder="// Paste your code here..." rows={8} className="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-green-300 font-mono text-sm placeholder-gray-600 focus:outline-none focus:border-indigo-600 resize-none" />
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={onClose} className="flex-1 px-4 py-2 border border-gray-700 rounded-lg text-gray-400 hover:bg-gray-800">Cancel</button>
        <button onClick={handleAdd} className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium">Save Snippet</button>
      </div>
    </div>
  );
}

export default function CodeVault() {
  const [snippets, setSnippets] = useState(() => load("cv-snippets", SAMPLE_SNIPPETS));
  const [folders, setFolders] = useState(() => load("cv-folders", SAMPLE_FOLDERS));
  const [search, setSearch] = useState("");
  const [filterLang, setFilterLang] = useState("All");
  const [filterFolder, setFilterFolder] = useState("All");
  const [filterTag, setFilterTag] = useState("All");
  const [sortBy, setSortBy] = useState("createdAt");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [aiMode, setAiMode] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [convertLang, setConvertLang] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => { localStorage.setItem("cv-snippets", JSON.stringify(snippets)); }, [snippets]);
  useEffect(() => { localStorage.setItem("cv-folders", JSON.stringify(folders)); }, [folders]);

  const allTags = [...new Set(snippets.flatMap(s => s.tags))];
  const usedLangs = [...new Set(snippets.map(s => s.language))];

  const filtered = snippets
    .filter(s => {
      const q = search.toLowerCase();
      const matchSearch = !q || s.title.toLowerCase().includes(q) || s.tags.some(t => t.includes(q)) || s.code.toLowerCase().includes(q);
      const matchLang = filterLang === "All" || s.language === filterLang;
      const matchFolder = filterFolder === "All" || s.folderId === filterFolder;
      const matchTag = filterTag === "All" || s.tags.includes(filterTag);
      return matchSearch && matchLang && matchFolder && matchTag;
    })
    .sort((a, b) => new Date(b[sortBy]) - new Date(a[sortBy]));

  const addSnippet = (snippet) => {
    setSnippets(prev => [{ ...snippet, id: Date.now().toString(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...prev]);
    setShowAdd(false);
  };

  const deleteSnippet = (id) => {
    setSnippets(prev => prev.filter(s => s.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const updateSnippet = (updated) => {
    setSnippets(prev => prev.map(s => s.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : s));
    setSelected(updated);
  };

  const addFolder = () => {
    if (newFolderName.trim()) {
      setFolders(prev => [...prev, { id: Date.now().toString(), name: newFolderName.trim() }]);
      setNewFolderName("");
      setShowAddFolder(false);
    }
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const closeDetail = () => { setSelected(null); setAiResult(null); setAiMode(null); };

  const runAI = async (mode) => {
    setAiLoading(true);
    setAiResult(null);
    setAiMode(mode);
    let prompt = "";
    if (mode === "explain") prompt = "Explain what this " + selected.language + " code does, line by line if needed:\n\n" + selected.code;
    else if (mode === "improve") prompt = "Improve and optimize this " + selected.language + " code. Return ONLY the improved code, no explanation:\n\n" + selected.code;
    else if (mode === "convert") prompt = "Convert this " + selected.language + " code to " + convertLang + ". Return ONLY the converted code, no explanation:\n\n" + selected.code;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      const text = data.content.map(i => i.type === "text" ? i.text : "").join("");
      setAiResult(text);
    } catch (e) {
      setAiResult("Error: Could not reach AI. Please try again.");
    }
    setAiLoading(false);
  };

  const cleanCode = (text) => text.replace(/```[\w]*\n?/g, "").replace(/```/g, "").trim();

  const applyImprovement = () => {
    if (aiMode === "improve" && aiResult) {
      updateSnippet({ ...selected, code: cleanCode(aiResult) });
      setAiResult(null); setAiMode(null);
    }
  };

  const applyConversion = () => {
    if (aiMode === "convert" && aiResult) {
      addSnippet({ title: selected.title + " (" + convertLang + ")", language: convertLang, folderId: selected.folderId, tags: selected.tags, code: cleanCode(aiResult) });
      setAiResult(null); setAiMode(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Moon className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-bold text-white">CodeVault</h1>
            <span className="text-xs bg-indigo-900 text-indigo-300 px-2 py-1 rounded-full">v1.0</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowAddFolder(true)} className="px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center gap-2 text-sm text-gray-300">
              <FolderPlus className="w-4 h-4" /> Folder
            </button>
            <button onClick={() => setShowAdd(true)} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center gap-2 text-sm text-white font-medium">
              <Plus className="w-4 h-4" /> New Snippet
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 flex gap-6">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Folders</h3>
            <div onClick={() => setFilterFolder("All")} className={"flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 " + (filterFolder === "All" ? "bg-indigo-900 text-indigo-300" : "text-gray-400 hover:bg-gray-800")}>
              All Folders
            </div>
            {folders.map(f => (
              <div key={f.id} onClick={() => setFilterFolder(f.id)} className={"flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 " + (filterFolder === f.id ? "bg-indigo-900 text-indigo-300" : "text-gray-400 hover:bg-gray-800")}>
                <span>📁</span> {f.name}
                <span className="ml-auto text-xs text-gray-600">{snippets.filter(s => s.folderId === f.id).length}</span>
              </div>
            ))}

            <h3 className="text-xs font-semibold text-gray-500 uppercase mt-5 mb-2">Tags</h3>
            <div onClick={() => setFilterTag("All")} className={"px-3 py-1.5 rounded-lg cursor-pointer text-sm mb-1 " + (filterTag === "All" ? "bg-indigo-900 text-indigo-300" : "text-gray-400 hover:bg-gray-800")}>
              All Tags
            </div>
            {allTags.map(t => (
              <div key={t} onClick={() => setFilterTag(t)} className={"flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-sm mb-1 " + (filterTag === t ? "bg-indigo-900 text-indigo-300" : "text-gray-400 hover:bg-gray-800")}>
                <Tag className="w-3 h-3" /> #{t}
              </div>
            ))}

            <h3 className="text-xs font-semibold text-gray-500 uppercase mt-5 mb-2">Language</h3>
            <div onClick={() => setFilterLang("All")} className={"px-3 py-1.5 rounded-lg cursor-pointer text-sm mb-1 " + (filterLang === "All" ? "bg-indigo-900 text-indigo-300" : "text-gray-400 hover:bg-gray-800")}>
              All Languages
            </div>
            {usedLangs.map(l => (
              <div key={l} onClick={() => setFilterLang(l)} className={"px-3 py-1.5 rounded-lg cursor-pointer text-sm mb-1 " + (filterLang === l ? "bg-indigo-900 text-indigo-300" : "text-gray-400 hover:bg-gray-800")}>
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search & Sort */}
          <div className="flex gap-3 mb-5">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search snippets, tags, or code..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-indigo-600"
              />
            </div>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-indigo-600">
              <option value="createdAt">Created</option>
              <option value="updatedAt">Updated</option>
            </select>
          </div>

          {/* Snippet Cards */}
          <div className="grid gap-3">
            {filtered.length === 0 && (
              <div className="text-center text-gray-600 py-12">No snippets found. Try adding one!</div>
            )}
            {filtered.map(s => (
              <div key={s.id} onClick={() => setSelected(s)} className="bg-gray-900 border border-gray-800 rounded-xl p-4 cursor-pointer hover:border-indigo-800 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{s.title}</h3>
                    <span className="text-xs bg-indigo-900 text-indigo-300 px-2 py-0.5 rounded-full">{s.language}</span>
                  </div>
                  <button onClick={e => { e.stopPropagation(); deleteSnippet(s.id); }} className="text-gray-600 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-2 mb-3">
                  {s.tags.map(t => (
                    <span key={t} className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">#{t}</span>
                  ))}
                </div>
                <pre className="text-xs text-gray-500 bg-gray-950 rounded-lg p-3 overflow-hidden max-h-24 whitespace-pre-wrap">{s.code}</pre>
                <div className="flex justify-between mt-2 text-xs text-gray-600">
                  <span>📁 {folders.find(f => f.id === s.folderId)?.name || "No folder"}</span>
                  <span>Created {new Date(s.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50" onClick={closeDetail}>
          <div className="bg-gray-900 border border-gray-800 rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-white">{selected.title}</h2>
                <span className="text-xs bg-indigo-900 text-indigo-300 px-2 py-0.5 rounded-full">{selected.language}</span>
              </div>
              <button onClick={closeDetail} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="overflow-y-auto p-5 flex-1">
              {/* Code */}
              <div className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 font-mono">{selected.language.toLowerCase()}</span>
                  <button onClick={() => copyCode(selected.code)} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white bg-gray-800 px-2 py-1 rounded">
                    {copied ? <><Check className="w-3 h-3 text-green-400" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy</>}
                  </button>
                </div>
                <pre className="bg-gray-950 rounded-lg p-4 text-sm text-green-300 whitespace-pre-wrap overflow-x-auto font-mono">{selected.code}</pre>
              </div>

              {/* Tags */}
              <div className="flex gap-2 mt-4">
                {selected.tags.map(t => (
                  <span key={t} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">#{t}</span>
                ))}
              </div>

              {/* Info */}
              <div className="flex justify-between mt-3 text-xs text-gray-600">
                <span>📁 {folders.find(f => f.id === selected.folderId)?.name || "No folder"}</span>
                <span>Updated {new Date(selected.updatedAt).toLocaleDateString()}</span>
              </div>

              {/* AI Tools */}
              <div className="mt-5 border-t border-gray-800 pt-5">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <h3 className="text-sm font-semibold text-purple-400">AI Tools</h3>
                </div>
                <div className="flex gap-2 flex-wrap items-center">
                  <button onClick={() => runAI("explain")} className="px-3 py-1.5 bg-purple-900 hover:bg-purple-800 text-purple-300 text-xs rounded-lg">Explain Code</button>
                  <button onClick={() => runAI("improve")} className="px-3 py-1.5 bg-purple-900 hover:bg-purple-800 text-purple-300 text-xs rounded-lg">Improve Code</button>
                  <select value={convertLang} onChange={e => setConvertLang(e.target.value)} className="bg-gray-800 border border-gray-700 text-gray-300 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-purple-600">
                    <option value="">Pick language...</option>
                    {LANGUAGES.filter(l => l !== selected.language).map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <button onClick={() => convertLang && runAI("convert")} disabled={!convertLang} className="px-3 py-1.5 bg-purple-900 hover:bg-purple-800 text-purple-300 text-xs rounded-lg disabled:opacity-40">Convert</button>
                </div>

                {aiLoading && (
                  <div className="mt-4 text-sm text-gray-500">AI is analyzing your code...</div>
                )}

                {aiResult && (
                  <div className="mt-4 bg-gray-950 border border-gray-800 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-purple-400 font-semibold uppercase">
                        {aiMode === "explain" ? "Explanation" : aiMode === "improve" ? "Improved Code" : "Converted Code"}
                      </span>
                      <div className="flex gap-2">
                        {(aiMode === "improve" || aiMode === "convert") && (
                          <button onClick={aiMode === "improve" ? applyImprovement : applyConversion} className="text-xs bg-green-900 hover:bg-green-800 text-green-300 px-2 py-0.5 rounded">
                            {aiMode === "improve" ? "Apply" : "Save as New"}
                          </button>
                        )}
                        <button onClick={() => setAiResult(null)} className="text-gray-600 hover:text-gray-400"><X className="w-3 h-3" /></button>
                      </div>
                    </div>
                    <pre className={"text-sm whitespace-pre-wrap " + (aiMode === "explain" ? "text-gray-300" : "text-green-300 font-mono")}>{aiResult}</pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Snippet Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50" onClick={() => setShowAdd(false)}>
          <div className="bg-gray-900 border border-gray-800 rounded-xl max-w-lg w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-gray-800">
              <h2 className="text-lg font-bold text-white">New Snippet</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <AddSnippetForm folders={folders} onAdd={addSnippet} onClose={() => setShowAdd(false)} />
          </div>
        </div>
      )}

      {/* Add Folder Modal */}
      {showAddFolder && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50" onClick={() => setShowAddFolder(false)}>
          <div className="bg-gray-900 border border-gray-800 rounded-xl max-w-sm w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-white">New Folder</h2>
              <button onClick={() => setShowAddFolder(false)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <input
              type="text"
              value={newFolderName}
              onChange={e => setNewFolderName(e.target.value)}
              placeholder="Folder name..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-600"
              autoFocus
            />
            <div className="flex gap-3 mt-4">
              <button onClick={() => setShowAddFolder(false)} className="flex-1 px-4 py-2 border border-gray-700 rounded-lg text-gray-400 hover:bg-gray-800">Cancel</button>
              <button onClick={addFolder} className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium">Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
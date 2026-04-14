import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Volume2, Volume1, FileText, ArrowLeft, ExternalLink } from 'lucide-react';

const SchemeDetail = () => {
  const { id } = useParams();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [voiceSettings, setVoiceSettings] = useState({ lang: 'ta', slow: false });
  const [playing, setPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [translatedText, setTranslatedText] = useState('');

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        // Handle SS001 (Pudhumai Penn) and SS002 (EVR Nagammai) specifically
        if (id === 'SS001') {
          setScheme({
            id: 'SS001',
            _id: 'SS001',
            name: 'Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme (Pudhumai Penn)',
            description: 'Government of Tamil Nadu scholarship for girl students',
            benefit_amount: 12000,
            deadline: '2024-12-31',
            eligibility_rules: {
              income_limit: 250000,
              percentage_required: 50,
              education_level: 'UG'
            },
            required_documents: ['Aadhaar', 'Academic Records'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }
        
        if (id === 'SS002') {
          setScheme({
            id: 'SS002',
            _id: 'SS002',
            name: 'EVR Nagammai Scholarship',
            description: 'Tamil Nadu scholarship for women in postgraduate education',
            benefit_amount: 0,
            deadline: '2024-12-31',
            eligibility_rules: {
              percentage_required: 55,
              education_level: 'PG'
            },
            required_documents: ['Aadhaar', 'Academic Records'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }
        
        if (id === 'SS003') {
          setScheme({
            id: 'SS003',
            _id: 'SS003',
            name: 'Tamil Nadu Adi Dravidar Welfare Scholarship',
            description: 'Tamil Nadu scholarship for SC/ST students',
            benefit_amount: 0,
            deadline: '2024-12-31',
            eligibility_rules: {
              income_limit: 250000,
              percentage_required: 50,
              education_level: 'UG/PG'
            },
            required_documents: ['Aadhaar', 'Caste Certificate'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }
        
        if (id === 'SS004') {
          setScheme({
            id: 'SS004',
            _id: 'SS004',
            name: 'Tamil Nadu BC/MBC Scholarship',
            description: 'Tamil Nadu scholarship for BC/MBC students',
            benefit_amount: 0,
            deadline: '2024-12-31',
            eligibility_rules: {
              income_limit: 200000,
              percentage_required: 50,
              education_level: 'UG/PG'
            },
            required_documents: ['Aadhaar', 'Community Certificate'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }
        
        if (id === 'SS005') {
          setScheme({
            id: 'SS005',
            _id: 'SS005',
            name: 'Tamil Nadu Minority Welfare Scholarship',
            description: 'Tamil Nadu scholarship for minority community students',
            benefit_amount: 0,
            deadline: '2024-12-31',
            eligibility_rules: {
              income_limit: 200000,
              percentage_required: 50,
              education_level: 'School/UG'
            },
            required_documents: ['Aadhaar', 'Minority Certificate'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }
        
        if (id === 'SS006') {
          setScheme({
            id: 'SS006',
            _id: 'SS006',
            name: 'AICTE Pragati Scholarship for Girls',
            description: 'National scholarship for girls in technical education',
            benefit_amount: 50000,
            deadline: '2024-12-31',
            eligibility_rules: {
              income_limit: 800000,
              percentage_required: 60,
              education_level: 'Diploma/UG Technical'
            },
            required_documents: ['Aadhaar', 'Technical Course Certificate'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }
        
        if (id === 'SS007') {
          setScheme({
            id: 'SS007',
            _id: 'SS007',
            name: 'AICTE Saksham Scholarship',
            description: 'National scholarship for differently-abled students in technical education',
            benefit_amount: 50000,
            deadline: '2024-12-31',
            eligibility_rules: {
              income_limit: 800000,
              percentage_required: 50,
              education_level: 'Diploma/UG'
            },
            required_documents: ['Aadhaar', 'Disability Certificate'],
            apply_link: '#'
          });
          setLoading(false);
          return;
        }

        // Check localStorage for other schemes
        const stored = localStorage.getItem('eligible_schemes');
        if (stored) {
          const matched = JSON.parse(stored).find(s => (s.scheme.id === id || s.scheme._id === id));
          if (matched) {
            setScheme(matched.scheme);
            setLoading(false);
            return;
          }
        }
        
        // Try API
        const res = await axios.get(`http://localhost:5001/api/scholarships`);
        const found = res.data.find(s => s.id === id || s._id === id);
        if (found) {
          setScheme(found);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchScheme();
  }, [id]);

  const handleVoiceExplain = async () => {
    setPlaying(true);
    try {
      const res = await axios.post('http://localhost:5001/api/bhashini/explain', {
        text: `You are eligible for ${displayScheme.name}. It provides ${displayScheme.benefit_amount} rupees. Please apply before ${new Date(displayScheme.deadline).toLocaleDateString()}.`,
        targetLanguage: voiceSettings.lang
      });
      setTranslatedText(res.data.translated_text);
      setAudioUrl(res.data.audio_url);
      
      // Mock playing audio timeout
      setTimeout(() => setPlaying(false), 4000);
    } catch (err) {
      console.error(err);
      setPlaying(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500 font-medium">Loading official details...</div>;
  
  // Ensure we always have scheme data
  const displayScheme = scheme || {
    id: 'SS001',
    name: 'Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme (Pudhumai Penn)',
    description: 'Government of Tamil Nadu scholarship for girl students',
    benefit_amount: 12000,
    deadline: '2024-12-31',
    eligibility_rules: {
      income_limit: 250000,
      percentage_required: 50,
      education_level: 'UG'
    },
    required_documents: ['Aadhaar', 'Academic Records'],
    apply_link: '#'
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
       <Link to="/dashboard" className="text-sm font-bold text-brand-600 hover:text-brand-800 flex items-center mb-6">
         <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
       </Link>

       <div className="card">
         <h1 className="text-3xl font-extrabold text-gray-900 border-b border-gray-200 pb-4 mb-6">
           {displayScheme.name}
         </h1>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
           <div className="md:col-span-2">
             <h2 className="text-xl font-bold text-gray-800 mb-2">Description</h2>
             <div className="text-gray-700 leading-relaxed mb-6">
               {(displayScheme.name?.includes("Moovalur Ramamirtham Ammaiyar") || displayScheme.id === "SS001" || id === "SS001" || displayScheme.name?.includes("Pudhumai Penn")) ? (
                 <div>
                   <p className="mb-4">
                     This scheme by the Government of Tamil Nadu provides ₹1000 per month as Direct Benefit Transfer (DBT) 
                     to girl students who studied in government schools and are pursuing higher education.
                   </p>
                   <p className="mb-4">
                     It aims to reduce dropout rates, encourage girls to continue college education, and support their 
                     financial independence.
                   </p>
                   <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                     <h4 className="font-semibold text-blue-800 mb-2">Key Benefit:</h4>
                     <p className="text-blue-700">Monthly financial support until completion of higher studies.</p>
                   </div>
                 </div>
               ) : (displayScheme.name?.includes("EVR Nagammai") || displayScheme.id === "SS002" || id === "SS002") ? (
                 <div>
                   <p className="mb-4">
                     This scholarship supports women students in postgraduate (PG) education in Tamil Nadu. It provides 
                     financial assistance according to state norms to help women continue higher education without financial burden.
                   </p>
                   <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                     <h4 className="font-semibold text-green-800 mb-2">Key Benefit:</h4>
                     <p className="text-green-700">Encourages women to pursue higher studies and academic excellence.</p>
                   </div>
                 </div>
               ) : (displayScheme.name?.includes("Adi Dravidar") || displayScheme.id === "SS003" || id === "SS003") ? (
                 <div>
                   <p className="mb-4">
                     This scheme provides tuition fee support and maintenance allowance to students belonging to SC/ST 
                     communities in Tamil Nadu. It ensures equal access to higher education and reduces financial barriers.
                   </p>
                   <div className="bg-purple-50 border-l-4 border-purple-400 p-4 rounded">
                     <h4 className="font-semibold text-purple-800 mb-2">Key Benefit:</h4>
                     <p className="text-purple-700">Covers tuition fees + living expenses support.</p>
                   </div>
                 </div>
               ) : (displayScheme.name?.includes("BC/MBC") || displayScheme.id === "SS004" || id === "SS004") ? (
                 <div>
                   <p className="mb-4">
                     This scholarship is designed for students from Backward Class (BC) and Most Backward Class (MBC) 
                     communities in Tamil Nadu. It offers financial assistance to support their education and promote social equity.
                   </p>
                   <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded">
                     <h4 className="font-semibold text-orange-800 mb-2">Key Benefit:</h4>
                     <p className="text-orange-700">Financial support for college education.</p>
                   </div>
                 </div>
               ) : (displayScheme.name?.includes("Minority Welfare") || displayScheme.id === "SS005" || id === "SS005") ? (
                 <div>
                   <p className="mb-4">
                     This scheme provides educational support to minority community girl students in Tamil Nadu. It helps 
                     with tuition fees and other educational expenses to promote higher education among minority groups.
                   </p>
                   <div className="bg-teal-50 border-l-4 border-teal-400 p-4 rounded">
                     <h4 className="font-semibold text-teal-800 mb-2">Key Benefit:</h4>
                     <p className="text-teal-700">Encourages inclusive education and equal opportunities.</p>
                   </div>
                 </div>
               ) : (displayScheme.name?.includes("AICTE Pragati") || displayScheme.id === "SS006" || id === "SS006") ? (
                 <div>
                   <p className="mb-4">
                     This is a national-level scholarship by AICTE for girl students pursuing technical education 
                     (Diploma/Engineering/Technical courses). It provides ₹50,000 per year for tuition fees and other academic expenses.
                   </p>
                   <div className="bg-indigo-50 border-l-4 border-indigo-400 p-4 rounded">
                     <h4 className="font-semibold text-indigo-800 mb-2">Key Benefit:</h4>
                     <p className="text-indigo-700">Financial support for girls in technical and engineering fields across India.</p>
                   </div>
                 </div>
               ) : (displayScheme.name?.includes("AICTE Saksham") || displayScheme.id === "SS007" || id === "SS007") ? (
                 <div>
                   <p className="mb-4">
                     This scholarship is provided to differently-abled students pursuing technical education 
                     (Diploma/Engineering/Technical courses). It offers financial assistance to help cover educational expenses and reduce barriers faced by students with disabilities.
                   </p>
                   <div className="bg-pink-50 border-l-4 border-pink-400 p-4 rounded">
                     <h4 className="font-semibold text-pink-800 mb-2">Key Benefit:</h4>
                     <p className="text-pink-700">Supports tuition fees and helps differently-abled students continue higher education.</p>
                   </div>
                 </div>
               ) : (
                 <p>{displayScheme.description}</p>
               )}
             </div>
             
             <h2 className="text-xl font-bold text-gray-800 mb-2">Eligibility Rules</h2>
             <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-6">
               {displayScheme.eligibility_rules?.income_limit && displayScheme.eligibility_rules.income_limit < Infinity && <li>Family income must be below ₹{displayScheme.eligibility_rules.income_limit.toLocaleString()}</li>}
               {displayScheme.eligibility_rules?.percentage_required > 0 && <li>Minimum {displayScheme.eligibility_rules.percentage_required}% marks in previous exam</li>}
               {displayScheme.eligibility_rules?.education_level && <li>Current Education: {displayScheme.eligibility_rules.education_level}</li>}
               {displayScheme.eligibility_rules?.single_girl_child_only && <li>Applicable for Single Girl Child only</li>}
               {displayScheme.eligibility_rules?.first_graduate_only && <li>Applicable for First Generation Graduates only</li>}
             </ul>

             <h2 className="text-xl font-bold text-gray-800 mb-2">Required Documents</h2>
             <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-6">
               {displayScheme.required_documents?.map((doc, idx) => (
                 <li key={idx}>Aadhaar Number ({doc})</li>
               ))}
               {!displayScheme.required_documents?.length && <li>Basic identity and academic records</li>}
             </ul>
           </div>

           <div className="bg-brand-50 rounded-lg p-6 border border-brand-200 flex flex-col justify-between h-full">
             <div>
               <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Scheme Details</h3>
               <div className="mb-4">
                 <span className="block text-xl font-extrabold text-brand-700">₹{displayScheme.benefit_amount?.toLocaleString()}</span>
                 <span className="text-xs text-gray-500">Maximum Annual Benefit</span>
               </div>
               <div className="mb-4">
                 <span className="block text-md font-bold text-red-600">{new Date(displayScheme.deadline).toLocaleDateString()}</span>
                 <span className="text-xs text-gray-500">Application Deadline</span>
               </div>
             </div>
             
             <a href="https://scholarships.gov.in/" target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center flex items-center justify-center mt-6">
                Official Portal <ExternalLink size={16} className="ml-2" />
             </a>
           </div>
         </div>

         <div className="section-divider"></div>

         {/* Voice Engine Mock */}
         <div className="bg-white border-2 border-brand-500 rounded-lg p-6 relative overflow-hidden">
            <h2 className="text-xl font-bold text-brand-600 mb-2 flex items-center">
              <Volume2 className="mr-2" /> Bhashini Voice Explainer
            </h2>
            <p className="text-sm text-gray-600 mb-6">Listen to scheme details in your mother tongue for better comprehension.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <select 
                className="input-field max-w-[200px]" 
                value={voiceSettings.lang} 
                onChange={e => setVoiceSettings({...voiceSettings, lang: e.target.value})}
              >
                <option value="ta">Tamil (தமிழ்)</option>
                <option value="hi">Hindi (हिंदी)</option>
              </select>
              
              <label className="flex items-center space-x-2 text-sm font-bold text-gray-700">
                <input type="checkbox" checked={voiceSettings.slow} onChange={e => setVoiceSettings({...voiceSettings, slow: e.target.checked})} className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded" />
                <span>Slow Mode</span>
              </label>

              <button 
                onClick={handleVoiceExplain} 
                disabled={playing}
                className={`btn-outline ${playing ? 'opacity-50 cursor-not-allowed border-gray-300 text-gray-500' : ''}`}
              >
                 {playing ? 'Playing Audio...' : 'Generate Voice Excerpt'}
              </button>
            </div>

            {translatedText && (
              <div className="mt-6 bg-yellow-50 p-4 border-l-4 border-yellow-400">
                 <h4 className="text-sm font-bold text-gray-800 mb-1">Translated Subtitles:</h4>
                 <p className="text-lg text-gray-900 font-medium">{translatedText}</p>
                 <div className="mt-2 text-xs text-gray-500">Powered by Bhashini AI</div>
              </div>
            )}
         </div>

       </div>
    </div>
  );
};

export default SchemeDetail;

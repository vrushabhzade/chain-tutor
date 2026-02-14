import { useState } from 'react';
import { Upload, X, Loader2, Link as LinkIcon, Plus } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input'; // Assuming Input exists or standard input
import { ipfsService } from '../services/ipfs';
import { useBlockchain } from '../contexts/BlockchainContext';
import { Link, useNavigate } from 'react-router-dom';

const InstructorStudio = () => {
    const navigate = useNavigate();
    // Form state
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: 'Beginner',
        coverImage: null,
    });

    const [curriculum, setCurriculum] = useState([
        { title: '', type: 'video', content: null }
    ]);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFormData(prev => ({ ...prev, coverImage: e.target.files[0] }));
        }
    };

    const addModule = () => {
        setCurriculum([...curriculum, { title: '', type: 'video', content: null }]);
    };

    const updateModule = (index, field, value) => {
        const newCurriculum = [...curriculum];
        newCurriculum[index][field] = value;
        setCurriculum(newCurriculum);
    };

    const removeModule = (index) => {
        if (curriculum.length > 1) {
            setCurriculum(curriculum.filter((_, i) => i !== index));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setUploadProgress(10);

        try {
            // 1. Upload cover image
            let coverHash = '';
            if (formData.coverImage) {
                coverHash = await ipfsService.uploadFile(formData.coverImage);
            }
            setUploadProgress(30);

            // 2. Upload module content
            const processedCurriculum = await Promise.all(curriculum.map(async (mod) => {
                let contentHash = '';
                if (mod.content && mod.content instanceof File) {
                    contentHash = await ipfsService.uploadFile(mod.content);
                }
                return { ...mod, content: contentHash };
            }));
            setUploadProgress(60);

            // 3. Create metadata JSON
            const courseMetadata = {
                ...formData,
                coverImage: coverHash,
                curriculum: processedCurriculum,
                created: new Date().toISOString()
            };

            const metadataHash = await ipfsService.uploadMetadata(courseMetadata);
            setUploadProgress(80);

            // 4. Call smart contract (mock for now but structure is ready)
            console.log('Contract Call with:', {
                title: formData.title,
                price: formData.price,
                metadataHash
            });

            // await createCourse(formData.title, formData.price, metadataHash);

            setUploadProgress(100);
            setTimeout(() => {
                navigate('/dashboard');
            }, 1000); // Simulate network delay

        } catch (error) {
            console.error('Submission failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container-custom max-w-4xl">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-secondary mb-2">Create New Course</h1>
                        <p className="text-secondary-lighter">Share your knowledge and earn Bitcoin.</p>
                    </div>
                    <Link to="/dashboard">
                        <Button variant="outline">Cancel</Button>
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <Card>
                        <h2 className="text-xl font-bold text-secondary mb-6">Course Details</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-2">Course Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    placeholder="e.g. Master Clarity Smart Contracts"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-secondary mb-2">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    placeholder="What will students learn in this course?"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-2">Price (BTC)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        step="0.0001"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                        placeholder="0.005"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-2">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                                    >
                                        <option>Beginner</option>
                                        <option>Intermediate</option>
                                        <option>Advanced</option>
                                        <option>Expert</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-secondary mb-2">Cover Image</label>
                                <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                                    <input
                                        type="file"
                                        onChange={handleFileChange}
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <div className="flex flex-col items-center">
                                        <Upload className="h-8 w-8 text-slate-400 mb-2" />
                                        <p className="text-sm text-secondary-lighter">
                                            {formData.coverImage ? formData.coverImage.name : 'Click to upload cover image'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Curriculum */}
                    <Card>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-secondary">Curriculum</h2>
                            <Button type="button" size="sm" variant="outline" onClick={addModule}>
                                <Plus className="h-4 w-4 mr-1" /> Add Module
                            </Button>
                        </div>

                        <div className="space-y-4">
                            {curriculum.map((mod, idx) => (
                                <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group">
                                    <button
                                        type="button"
                                        onClick={() => removeModule(idx)}
                                        className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>

                                    <div className="grid md:grid-cols-2 gap-4 mb-3">
                                        <input
                                            type="text"
                                            value={mod.title}
                                            onChange={(e) => updateModule(idx, 'title', e.target.value)}
                                            placeholder={`Module ${idx + 1} Title`}
                                            className="px-3 py-2 rounded-md border border-slate-200 focus:outline-none focus:border-primary text-sm"
                                        />
                                        <select
                                            value={mod.type}
                                            onChange={(e) => updateModule(idx, 'type', e.target.value)}
                                            className="px-3 py-2 rounded-md border border-slate-200 focus:outline-none focus:border-primary text-sm bg-white"
                                        >
                                            <option value="video">Video</option>
                                            <option value="quiz">Quiz</option>
                                            <option value="project">Project</option>
                                        </select>
                                    </div>

                                    <div className="flex items-center space-x-2 text-sm text-secondary-lighter">
                                        <LinkIcon className="h-3 w-3" />
                                        <input
                                            type="file"
                                            className="text-xs"
                                            onChange={(e) => updateModule(idx, 'content', e.target.files[0])}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Submit Action */}
                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            size="lg"
                            className="w-full md:w-auto px-12"
                            isLoading={isSubmitting}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <span className="flex items-center">
                                    Processing... {uploadProgress}%
                                </span>
                            ) : 'Publish Course'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InstructorStudio;

import React, { useState, useEffect } from 'react';

// ✅ CORRECTED PATHS: These are absolute imports from the 'src' directory,
// which is configured by "baseUrl": "src" in your tsconfig.json.
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const EditCourseForm = ({ course, onCourseUpdated, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [duration, setDuration] = useState('');
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const [isLoading, setIsLoading] = useState(false);

  // When the component is shown, pre-fill the form with the existing course data
  useEffect(() => {
    if (course) {
      setTitle(course.title);
      setDescription(course.description);
      setCategory(course.category);
      setDifficulty(course.difficulty);
      setDuration(course.duration || '');
    }
  }, [course]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ message: '', type: '' });
    setIsLoading(true);

    try {
      const response = await fetch(`http://localhost:5000/api/admin/courses/${course._id}`, {
        method: 'PUT',
        credentials: 'include', // Automatically send the auth cookie
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, category, difficulty, duration }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update course');
      }
      
      setFeedback({ message: 'Course updated successfully!', type: 'success' });
      
      // Wait for a moment before closing the form so the user can see the success message
      setTimeout(() => {
        onCourseUpdated(); // This tells the dashboard to refresh and hide the form
      }, 1500);

    } catch (err) {
      setFeedback({ message: err.message, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto mt-4">
      <CardHeader>
        <CardTitle>Editing: {course.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">Course Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty Level</Label>
                    <Select onValueChange={setDifficulty} value={difficulty}>
                        <SelectTrigger id="difficulty"><SelectValue placeholder="Select level" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Beginner">Beginner</SelectItem>
                            <SelectItem value="Intermediate">Intermediate</SelectItem>
                            <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} required />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g., 4 Weeks" required />
            </div>

            <div className="flex justify-end space-x-2 mt-6">
                <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Changes'}
                </Button>
            </div>
        </form>
         {feedback.message && (
          <Alert variant={feedback.type === 'error' ? 'destructive' : 'default'} className="mt-6">
            <AlertTitle>{feedback.type === 'error' ? 'Error' : 'Success'}</AlertTitle>
            <AlertDescription>{feedback.message}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default EditCourseForm;


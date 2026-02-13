import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Heart } from 'lucide-react';
import { SiFacebook, SiX, SiInstagram } from 'react-icons/si';
import { useQuizQuestionsStorage } from '@/hooks/useQuizQuestionsStorage';

type Step = 'valentine' | 'details' | 'quiz' | 'certificate';

interface QuizQuestion {
  id: string;
  question: string;
  answer: string;
}

interface BoyfriendDetails {
  name: string;
  age: string;
  favoriteMemory: string;
}

function App() {
  const [step, setStep] = useState<Step>('valentine');
  const [accepted, setAccepted] = useState(false);
  const [showDenial, setShowDenial] = useState(false);
  const [boyfriendDetails, setBoyfriendDetails] = useState<BoyfriendDetails>({
    name: '',
    age: '',
    favoriteMemory: '',
  });
  const { questions: quizQuestions, setQuestions: setQuizQuestions } = useQuizQuestionsStorage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleValentineChoice = (choice: 'yes' | 'obviously' | 'no') => {
    if (choice === 'no') {
      setShowDenial(true);
    } else {
      setAccepted(true);
      setShowDenial(false);
      setStep('details');
    }
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (boyfriendDetails.name.trim()) {
      setCurrentQuestionIndex(0);
      setStep('quiz');
    }
  };

  const handleQuizAnswer = (answer: string) => {
    const updatedQuestions = [...quizQuestions];
    updatedQuestions[currentQuestionIndex].answer = answer;
    setQuizQuestions(updatedQuestions);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('certificate');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Cute background */}
      <div
        className="fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: 'url(/assets/generated/cute-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-6 px-4 border-b border-border/50 backdrop-blur-sm">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-primary">
                Valentine's Day
              </h1>
            </div>
            <Heart className="w-6 h-6 text-primary animate-pulse" />
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            {step === 'valentine' && (
              <Card className="border-2 border-primary/30 shadow-soft">
                <CardHeader className="text-center space-y-4">
                  <img
                    src="/assets/generated/cute-frog-intro.dim_512x512.png"
                    alt="Cute frog"
                    className="w-32 h-32 mx-auto object-contain"
                  />
                  <CardTitle className="text-4xl font-bold text-primary">
                    Will you be my Valentine?
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Choose wisely... 💕
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3">
                    <Button
                      size="lg"
                      variant="default"
                      className="text-lg h-14 bg-primary hover:bg-primary/90"
                      onClick={() => handleValentineChoice('yes')}
                    >
                      yes
                    </Button>
                    <Button
                      size="lg"
                      variant="default"
                      className="text-lg h-14 bg-primary hover:bg-primary/90"
                      onClick={() => handleValentineChoice('obviously')}
                    >
                      obviously
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-lg h-14 border-primary text-primary hover:bg-primary/10"
                      onClick={() => handleValentineChoice('no')}
                    >
                      hell nah
                    </Button>
                  </div>

                  {showDenial && (
                    <div className="mt-6">
                      <Alert className="border-primary bg-primary/10">
                        <AlertDescription className="text-center font-medium">
                          gurl u got no choice, go choose yes before i bite yo ass
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {step === 'details' && (
              <Card className="border-2 border-primary/30 shadow-soft">
                <CardHeader>
                  <CardTitle className="text-3xl text-primary">
                    Tell me about yourself
                  </CardTitle>
                  <CardDescription>
                    I need some details for our special certificate 💕
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleDetailsSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base">
                        Your Name *
                      </Label>
                      <Input
                        id="name"
                        required
                        value={boyfriendDetails.name}
                        onChange={(e) =>
                          setBoyfriendDetails({
                            ...boyfriendDetails,
                            name: e.target.value,
                          })
                        }
                        placeholder="Enter your name"
                        className="h-12 text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="age" className="text-base">
                        Your Age
                      </Label>
                      <Input
                        id="age"
                        value={boyfriendDetails.age}
                        onChange={(e) =>
                          setBoyfriendDetails({
                            ...boyfriendDetails,
                            age: e.target.value,
                          })
                        }
                        placeholder="Enter your age"
                        className="h-12 text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="memory" className="text-base">
                        Our Favorite Memory
                      </Label>
                      <Textarea
                        id="memory"
                        value={boyfriendDetails.favoriteMemory}
                        onChange={(e) =>
                          setBoyfriendDetails({
                            ...boyfriendDetails,
                            favoriteMemory: e.target.value,
                          })
                        }
                        placeholder="Share a special moment..."
                        className="min-h-24 text-base"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-12 text-lg bg-primary hover:bg-primary/90"
                    >
                      Continue to Quiz
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {step === 'quiz' && (
              <Card className="border-2 border-primary/30 shadow-soft">
                <CardHeader>
                  <CardTitle className="text-3xl text-primary">
                    Question {currentQuestionIndex + 1} of {quizQuestions.length}
                  </CardTitle>
                  <CardDescription>
                    Answer honestly, my love 💕
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-6 rounded-lg bg-muted/50 border border-border">
                    <p className="text-xl font-medium">
                      {quizQuestions[currentQuestionIndex].question}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="answer" className="text-base">
                      Your Answer
                    </Label>
                    <Textarea
                      id="answer"
                      placeholder="Type your answer here..."
                      className="min-h-32 text-base"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.ctrlKey) {
                          const answer = e.currentTarget.value;
                          if (answer.trim()) {
                            handleQuizAnswer(answer);
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                  </div>

                  <Button
                    size="lg"
                    className="w-full h-12 text-lg bg-primary hover:bg-primary/90"
                    onClick={(e) => {
                      const textarea = document.getElementById(
                        'answer'
                      ) as HTMLTextAreaElement;
                      if (textarea?.value.trim()) {
                        handleQuizAnswer(textarea.value);
                        textarea.value = '';
                      }
                    }}
                  >
                    {currentQuestionIndex < quizQuestions.length - 1
                      ? 'Next Question'
                      : 'Finish Quiz'}
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 'certificate' && (
              <Card className="border-2 border-primary/30 shadow-soft overflow-hidden">
                <div
                  className="relative p-8 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url(/assets/generated/certificate-frame-cute.dim_1600x1200.png)',
                  }}
                >
                  <div className="relative z-10 bg-background/95 backdrop-blur-sm rounded-lg p-8 border-2 border-primary/50">
                    <div className="text-center space-y-6">
                      <div>
                        <h2 className="text-4xl font-bold text-primary mb-2">
                          Marriage Certificate
                        </h2>
                        <p className="text-muted-foreground italic">
                          Official Declaration of Eternal Love
                        </p>
                      </div>

                      <Separator className="bg-primary/30" />

                      <div className="space-y-4 text-lg">
                        <p className="leading-relaxed">
                          This certifies that on this day,{' '}
                          <span className="font-bold text-primary">
                            {new Date().toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                          , the following two souls have been united in eternal
                          love and partnership:
                        </p>

                        <div className="grid gap-4 my-8">
                          <div className="p-4 rounded-lg bg-muted/50 border border-primary/30">
                            <p className="text-sm text-muted-foreground mb-1">
                              First Party
                            </p>
                            <p className="text-2xl font-bold text-primary">
                              Spandana Nair
                            </p>
                          </div>

                          <div className="flex items-center justify-center">
                            <Heart className="w-8 h-8 text-primary" />
                          </div>

                          <div className="p-4 rounded-lg bg-muted/50 border border-primary/30">
                            <p className="text-sm text-muted-foreground mb-1">
                              Second Party
                            </p>
                            <p className="text-2xl font-bold text-primary">
                              {boyfriendDetails.name}
                            </p>
                            {boyfriendDetails.age && (
                              <p className="text-sm text-muted-foreground mt-1">
                                Age: {boyfriendDetails.age}
                              </p>
                            )}
                          </div>
                        </div>

                        {boyfriendDetails.favoriteMemory && (
                          <div className="p-4 rounded-lg bg-muted/50 border border-primary/30">
                            <p className="text-sm text-muted-foreground mb-2">
                              Our Favorite Memory
                            </p>
                            <p className="text-base italic">
                              "{boyfriendDetails.favoriteMemory}"
                            </p>
                          </div>
                        )}

                        <Separator className="bg-primary/30 my-6" />

                        <div className="space-y-3">
                          <h3 className="text-xl font-bold text-primary">
                            Quiz Responses
                          </h3>
                          <div className="space-y-3 text-left">
                            {quizQuestions.map((q, index) => (
                              <div
                                key={q.id}
                                className="p-3 rounded-lg bg-muted/30 border border-border"
                              >
                                <p className="font-medium text-sm text-muted-foreground mb-1">
                                  Q{index + 1}: {q.question}
                                </p>
                                <p className="text-base">
                                  {q.answer || '(No answer provided)'}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator className="bg-primary/30 my-6" />

                        <div className="pt-4">
                          <p className="text-sm text-muted-foreground italic">
                            Signed and sealed with love on{' '}
                            {new Date().toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <Button
                      size="lg"
                      className="flex-1 h-12 text-lg bg-primary hover:bg-primary/90"
                      onClick={() => window.print()}
                    >
                      Print Certificate
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="flex-1 h-12 text-lg border-primary text-primary hover:bg-primary/10"
                      onClick={() => {
                        const shareData = {
                          title: 'Our Marriage Certificate',
                          text: `${boyfriendDetails.name} and Spandana Nair are officially married! 💕`,
                        };
                        if (navigator.share) {
                          navigator.share(shareData);
                        } else {
                          alert('Share this page URL with your loved ones!');
                        }
                      }}
                    >
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 px-4 border-t border-border/50 backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>© {currentYear}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  Built with <Heart className="w-3 h-3 text-primary" /> using{' '}
                  <a
                    href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                      typeof window !== 'undefined'
                        ? window.location.hostname
                        : 'valentine-app'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    caffeine.ai
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <SiFacebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="X (Twitter)"
                >
                  <SiX className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

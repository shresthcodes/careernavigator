# CareerNavigator Use Case Diagram - Mermaid Format

## Use this at: https://mermaid.live/

```mermaid
graph LR
    %% Actors
    S[Student]
    M[Mentor]
    CA[College Admin]
    AI[AI System]
    
    %% System Boundary
    subgraph CareerNavigator["CareerNavigator System"]
        
        subgraph Auth["Authentication"]
            UC1[Register]
            UC2[Login]
            UC3[Email Verification]
            UC4[Password Reset]
            UC5[OAuth Login]
        end
        
        subgraph Profile["Profile Management"]
            UC6[Create Profile]
            UC7[Update Profile]
            UC8[Add Skills]
            UC9[Add Projects]
            UC10[Upload Resume]
        end
        
        subgraph Career["Career Assessment"]
            UC11[Take Career DNA Test]
            UC12[View Recommendations]
            UC13[Select Career Path]
            UC14[Retake Assessment]
        end
        
        subgraph Skills["Skill Development"]
            UC15[View Skill Gaps]
            UC16[Get Learning Roadmap]
            UC17[Track Progress]
            UC18[Verify Skills]
        end
        
        subgraph Jobs["Job Search"]
            UC19[Search Jobs]
            UC20[Filter Jobs]
            UC21[View Job Details]
            UC22[Bookmark Jobs]
            UC23[Set Job Alerts]
        end
        
        subgraph Apps["Application Tracking"]
            UC24[Apply to Job]
            UC25[Track Applications]
            UC26[Update Status]
            UC27[Add Notes]
            UC28[View Analytics]
        end
        
        subgraph Interview["Interview Prep"]
            UC29[Start Mock Interview]
            UC30[Record Interview]
            UC31[Get AI Feedback]
            UC32[View History]
        end
        
        subgraph Optimize["Profile Optimization"]
            UC33[Optimize LinkedIn]
            UC34[Build Resume]
            UC35[Generate Messages]
            UC36[ATS Optimization]
        end
        
        subgraph Mentor["Mentorship"]
            UC37[Find Mentors]
            UC38[Book Session]
            UC39[Join Video Call]
            UC40[Rate Mentor]
        end
        
        subgraph Community["Community"]
            UC41[Join Forums]
            UC42[Post Questions]
            UC43[Answer Questions]
            UC44[Create Study Group]
        end
        
        subgraph Referral["Referral Marketplace"]
            UC45[Post Referral]
            UC46[Request Referral]
            UC47[Track Referrals]
        end
        
        subgraph Premium["Premium Features"]
            UC48[Subscribe Premium]
            UC49[Process Payment]
            UC50[Manage Subscription]
        end
        
        subgraph College["College Portal"]
            UC51[Bulk Register]
            UC52[View Reports]
            UC53[Track Students]
        end
    end
    
    %% Connections
    S --> UC1
    S --> UC6
    S --> UC11
    S --> UC15
    S --> UC19
    S --> UC24
    S --> UC29
    S --> UC33
    S --> UC37
    S --> UC41
    S --> UC45
    S --> UC48
    
    M --> UC2
    M --> UC37
    M --> UC38
    
    CA --> UC2
    CA --> UC51
    CA --> UC52
    
    AI --> UC12
    AI --> UC16
    AI --> UC31
```

## Instructions:
1. Copy the mermaid code above
2. Go to: https://mermaid.live/
3. Paste in editor
4. Download as PNG/SVG
5. Layout will be more rectangular!


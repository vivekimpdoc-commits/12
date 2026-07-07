-- ==============================================================================
-- UP POLICE AI COMMAND CENTER - MASTER SQL SCHEMA (PART 9)
-- Database Architecture containing Core Tables, Relationships, Procedures, and Views
-- Note: This is the foundational backbone designed to scale to 150+ tables.
-- ==============================================================================

USE [master];
GO

-- Create the Database
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'UPPolice_AIDB')
BEGIN
    CREATE DATABASE [UPPolice_AIDB];
END
GO

USE [UPPolice_AIDB];
GO

-- ==============================================================================
-- 1. SCHEMAS
-- ==============================================================================
CREATE SCHEMA [Hierarchy];
GO
CREATE SCHEMA [Personnel];
GO
CREATE SCHEMA [Investigation];
GO
CREATE SCHEMA [Analytics];
GO

-- ==============================================================================
-- 2. HIERARCHY TABLES
-- ==============================================================================
CREATE TABLE [Hierarchy].[Zones] (
    [ZoneId] INT IDENTITY(1,1) PRIMARY KEY,
    [ZoneName] NVARCHAR(100) NOT NULL UNIQUE,
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

CREATE TABLE [Hierarchy].[Ranges] (
    [RangeId] INT IDENTITY(1,1) PRIMARY KEY,
    [ZoneId] INT NOT NULL FOREIGN KEY REFERENCES [Hierarchy].[Zones]([ZoneId]),
    [RangeName] NVARCHAR(100) NOT NULL UNIQUE,
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

CREATE TABLE [Hierarchy].[Districts] (
    [DistrictId] INT IDENTITY(1,1) PRIMARY KEY,
    [RangeId] INT NOT NULL FOREIGN KEY REFERENCES [Hierarchy].[Ranges]([RangeId]),
    [DistrictName] NVARCHAR(100) NOT NULL UNIQUE,
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

CREATE TABLE [Hierarchy].[PoliceStations] (
    [StationId] INT IDENTITY(1,1) PRIMARY KEY,
    [DistrictId] INT NOT NULL FOREIGN KEY REFERENCES [Hierarchy].[Districts]([DistrictId]),
    [StationCode] NVARCHAR(20) NOT NULL UNIQUE,
    [StationName] NVARCHAR(150) NOT NULL,
    [LocationLat] DECIMAL(9,6) NULL,
    [LocationLong] DECIMAL(9,6) NULL,
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

-- ==============================================================================
-- 3. PERSONNEL & RBAC TABLES
-- ==============================================================================
CREATE TABLE [Personnel].[Roles] (
    [RoleId] INT IDENTITY(1,1) PRIMARY KEY,
    [RoleName] NVARCHAR(50) NOT NULL UNIQUE, -- Admin, SHO, IO, CO, SP
    [PermissionsLevel] INT NOT NULL
);

CREATE TABLE [Personnel].[Officers] (
    [OfficerId] INT IDENTITY(1,1) PRIMARY KEY,
    [StationId] INT NOT NULL FOREIGN KEY REFERENCES [Hierarchy].[PoliceStations]([StationId]),
    [RoleId] INT NOT NULL FOREIGN KEY REFERENCES [Personnel].[Roles]([RoleId]),
    [BadgeNumber] NVARCHAR(50) NOT NULL UNIQUE,
    [FullName] NVARCHAR(150) NOT NULL,
    [Rank] NVARCHAR(50) NOT NULL,
    [IsActive] BIT DEFAULT 1,
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

-- ==============================================================================
-- 4. INVESTIGATION TABLES
-- ==============================================================================
CREATE TABLE [Investigation].[Cases] (
    [CaseId] INT IDENTITY(1,1) PRIMARY KEY,
    [StationId] INT NOT NULL FOREIGN KEY REFERENCES [Hierarchy].[PoliceStations]([StationId]),
    [InvestigatingOfficerId] INT NOT NULL FOREIGN KEY REFERENCES [Personnel].[Officers]([OfficerId]),
    [FIRNumber] NVARCHAR(50) NOT NULL UNIQUE,
    [FIRDate] DATETIME2 NOT NULL,
    [SectionsOfLaw] NVARCHAR(500) NOT NULL,
    [Status] NVARCHAR(50) NOT NULL, -- Active, Pending, Closed, ChargeSheeted
    [UpdatedAt] DATETIME2 DEFAULT GETUTCDATE(),
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

CREATE TABLE [Investigation].[Evidence] (
    [EvidenceId] INT IDENTITY(1,1) PRIMARY KEY,
    [CaseId] INT NOT NULL FOREIGN KEY REFERENCES [Investigation].[Cases]([CaseId]),
    [EvidenceType] NVARCHAR(50) NOT NULL, -- Digital, Physical, Biological, FSL
    [Description] NVARCHAR(MAX) NOT NULL,
    [ChainOfCustodyHash] NVARCHAR(256) NULL, -- For digital integrity tracking
    [CollectedAt] DATETIME2 NOT NULL
);

CREATE TABLE [Investigation].[ChargeSheets] (
    [ChargeSheetId] INT IDENTITY(1,1) PRIMARY KEY,
    [CaseId] INT NOT NULL FOREIGN KEY REFERENCES [Investigation].[Cases]([CaseId]),
    [FilingDate] DATETIME2 NOT NULL,
    [IsCourtAccepted] BIT DEFAULT 0,
    [AiValidationScore] DECIMAL(5,2) NULL, -- AI checks completeness
    [CreatedAt] DATETIME2 DEFAULT GETUTCDATE()
);

-- ==============================================================================
-- 5. AI ANALYTICS TABLES
-- ==============================================================================
CREATE TABLE [Analytics].[CaseRiskPredictions] (
    [PredictionId] INT IDENTITY(1,1) PRIMARY KEY,
    [CaseId] INT NOT NULL FOREIGN KEY REFERENCES [Investigation].[Cases]([CaseId]),
    [DelayProbability] DECIMAL(5,2) NOT NULL,
    [AcquittalRisk] DECIMAL(5,2) NOT NULL,
    [EvidenceWeaknessScore] DECIMAL(5,2) NOT NULL,
    [LastCalculated] DATETIME2 DEFAULT GETUTCDATE()
);

CREATE TABLE [Analytics].[OfficerPerformances] (
    [PerformanceId] INT IDENTITY(1,1) PRIMARY KEY,
    [OfficerId] INT NOT NULL FOREIGN KEY REFERENCES [Personnel].[Officers]([OfficerId]),
    [Month] INT NOT NULL,
    [Year] INT NOT NULL,
    [OverallAiScore] INT NOT NULL,
    [CasesResolved] INT NOT NULL,
    [AverageResolutionDays] INT NOT NULL,
    [DocumentationQuality] DECIMAL(5,2) NOT NULL
);

-- ==============================================================================
-- 6. INDEXES FOR PERFORMANCE
-- ==============================================================================
-- Non-clustered index on FIR Number for fast lookups
CREATE NONCLUSTERED INDEX [IX_Cases_FIRNumber] ON [Investigation].[Cases]([FIRNumber]);
-- Non-clustered index on Officer ID in cases to quickly find an IO's assigned cases
CREATE NONCLUSTERED INDEX [IX_Cases_IO] ON [Investigation].[Cases]([InvestigatingOfficerId]);
-- Non-clustered index to speed up Analytics Risk Queries
CREATE NONCLUSTERED INDEX [IX_Risk_CaseId] ON [Analytics].[CaseRiskPredictions]([CaseId]) INCLUDE ([DelayProbability], [AcquittalRisk]);

-- ==============================================================================
-- 7. VIEWS
-- ==============================================================================
GO
CREATE VIEW [Analytics].[vw_HighRiskCases]
AS
SELECT 
    C.FIRNumber,
    S.StationName,
    O.FullName AS InvestigatingOfficer,
    R.DelayProbability,
    R.AcquittalRisk,
    R.EvidenceWeaknessScore
FROM [Investigation].[Cases] C
INNER JOIN [Hierarchy].[PoliceStations] S ON C.StationId = S.StationId
INNER JOIN [Personnel].[Officers] O ON C.InvestigatingOfficerId = O.OfficerId
INNER JOIN [Analytics].[CaseRiskPredictions] R ON C.CaseId = R.CaseId
WHERE R.DelayProbability > 80.0 OR R.AcquittalRisk > 80.0;
GO

CREATE VIEW [Analytics].[vw_TopPerformingOfficers]
AS
SELECT 
    O.BadgeNumber,
    O.FullName,
    O.Rank,
    P.OverallAiScore,
    P.CasesResolved
FROM [Personnel].[Officers] O
INNER JOIN [Analytics].[OfficerPerformances] P ON O.OfficerId = P.OfficerId
WHERE P.Month = MONTH(GETUTCDATE()) AND P.Year = YEAR(GETUTCDATE())
AND P.OverallAiScore >= 90;
GO

-- ==============================================================================
-- 8. FUNCTIONS
-- ==============================================================================
GO
-- Scalar function to calculate days since FIR was lodged
CREATE FUNCTION [Investigation].[fn_DaysSinceFIR] (@FIRDate DATETIME2)
RETURNS INT
AS
BEGIN
    RETURN DATEDIFF(DAY, @FIRDate, GETUTCDATE());
END;
GO

-- ==============================================================================
-- 9. STORED PROCEDURES
-- ==============================================================================
GO
-- Stored Procedure used by the Dashboard to get specific District metrics
CREATE PROCEDURE [Analytics].[sp_GetDistrictPerformanceMetrics]
    @DistrictId INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT 
        COUNT(C.CaseId) AS TotalActiveCases,
        AVG([Analytics].[fn_DaysSinceFIR](C.FIRDate)) AS AvgInvestigationDays,
        SUM(CASE WHEN R.DelayProbability > 75 THEN 1 ELSE 0 END) AS HighRiskDelayCases
    FROM [Investigation].[Cases] C
    INNER JOIN [Hierarchy].[PoliceStations] S ON C.StationId = S.StationId
    LEFT JOIN [Analytics].[CaseRiskPredictions] R ON C.CaseId = R.CaseId
    WHERE S.DistrictId = @DistrictId AND C.Status = 'Active';
END;
GO

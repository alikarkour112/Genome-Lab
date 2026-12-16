"use strict";

// =====================================================
// GENOMELAB - EDIT YOUR TOOLS HERE
// =====================================================
// This file holds all 100 genome analysis tools (taken from your Word document), grouped in 10 sectors.
// Tools 1-10 = Sector 01, tools 11-20 = Sector 02, ... tools 91-100 = Sector 10.
//
// WHERE TO PUT THE LINK OF A TOOL:
//   Find the tool below and paste its address between the quotes of  link: ""
//   Example:   link: "https://www.ncbi.nlm.nih.gov/",
//   - Full web addresses (https://...) open in a new tab.
//   - Pages of your own site also work, e.g.  link: "tools/gc-content.html"
//   - Leave link: "" empty and the site shows "Link coming soon" for that tool automatically.
//
// OTHER OPTIONAL SETTINGS (per tool):
//   icon: "gene"                  -> built-in icon name (all icon names are listed in the ICONS list further down)
//   image: "assets/my-icon.svg"   -> add this line only if you want your own picture instead of the built-in icon
//
// Keep the commas after every "}," and keep the quotes around the text.
const TOOLS_PER_SECTOR = 10;

const TOOLS = [

  // ===== SECTOR 01 =====
  {
    id: 1, icon: "file-check",
    name: "Genome File Reader and Validator",
    description: "A tool ensures that viral genome sequences are correctly loaded before studying mutations, genes, or proteins.",
    phdApplication: "This tool reads and validate the following file formats; FASTA, GenBank, GFF3, GTF, GFF, VCF, FASTQ, PDB, and mmCIF.FASTA files, checks sequence formatting, and identifies invalid characters or malformed records.",
    link: "https://genome-file-reader-and-validator-buzeejexrsmntrz8atnhs7.streamlit.app/"   // <-- paste the link of tool 1 here
  },
  {
    id: 2, icon: "ruler",
    name: "Genome Length Calculator",
    description: "Calculates the total number of nucleotides in a genome or individual sequence.",
    phdApplication: "This tool calculates genome length, nucleotide composition, GC content, and sequence validity. It performs comparative genome analysis, pairwise length comparisons, and statistical outlier detection, while providing sequence visualization, reverse complement generation, and downloadable results in CSV and FASTA formats.",
    link: "https://genome-length-calculator-pxxykg7jtpaz2xigeofs3w.streamlit.app/"   // <-- paste the link of tool 2 here
  },
  {
    id: 3, icon: "pie",
    name: "GC Content Analyzer",
    description: "Calculates the percentage of guanine and cytosine nucleotides in a DNA or RNA sequence.",
    phdApplication: "Theis tool supports uploading multiple FASTA and GenBank files simultaneously, enabling researchers and students to analyze and compare multiple nucleotide sequences efficiently.It provides an interactive platform for analyzing DNA and RNA sequences, calculating nucleotide composition, evaluating GC content, and exploring GC distribution across genomic regions.",
    link: "https://nwjguimwn5gtuatg2zkcvv.streamlit.app/"   // <-- paste the link of tool 3 here
  },
  {
    id: 4, icon: "composition",
    name: "Nucleotide Composition Analyzer",
    description: "Calculates the frequencies and percentages of A, T, G, C, and U nucleotides.",
    phdApplication: "This tool analyzes nucleotide composition in DNA and RNA sequences. It calculates nucleotide counts, frequencies, percentages, GC content, AT content, nucleotide skews, and GC variation across sequence regions using sliding-window analysis..",
    link: "https://nucleotide-composition-analyzer-zqxyaxat6ezksczomhpmx8.streamlit.app/"   // <-- paste the link of tool 4 here
  },
  {
    id: 5, icon: "revcomp",
    name: "Reverse Complement Sequence Generator",
    description: "Generates the reverse complement of DNA sequences and handles complementary sequence orientation.",
    phdApplication: "Helps examine coding and complementary strands and interpret gene orientation.",
    link: ""   // <-- paste the link of tool 5 here
  },
  {
    id: 6, icon: "stats",
    name: "Genome Sequence Statistics Analyzer",
    description: "Generates comprehensive sequence statistics, including length, GC content, ambiguous bases, and sequence counts.",
    phdApplication: "Creates a baseline genomic profile before conducting comparative viral genomics.",
    link: ""   // <-- paste the link of tool 6 here
  },
  {
    id: 7, icon: "download",
    name: "NCBI Genome Retrieval & Download Tool",
    description: "Retrieves complete and partial microbial and viral genome sequences from NCBI.",
    phdApplication: "Allows you to collect reference genomes of SARS-CoV-2, influenza, Nipah, and other viruses.",
    link: ""   // <-- paste the link of tool 7 here
  },
  {
    id: 8, icon: "idcard",
    name: "Genome Accession & Metadata Retrieval Tool",
    description: "Retrieves accession numbers, organism names, collection dates, hosts, and available sequence metadata.",
    phdApplication: "Connects viral genome sequences with their biological and epidemiological information.",
    link: ""   // <-- paste the link of tool 8 here
  },
  {
    id: 9, icon: "convert",
    name: "Biological Sequence Format Converter",
    description: "Converts between FASTA, GenBank, EMBL, and other supported biological sequence formats.",
    phdApplication: "Prepares viral genome files for different annotation and comparative analysis programs.",
    link: ""   // <-- paste the link of tool 9 here
  },
  {
    id: 10, icon: "hist",
    name: "Genome Nucleotide Distribution Visualizer",
    description: "Generates graphical representations of nucleotide composition and genomic sequence characteristics.",
    phdApplication: "Helps identify unusual genomic regions and visualize differences between viral genomes.",
    link: ""   // <-- paste the link of tool 10 here
  },

  // ===== SECTOR 02 =====
  {
    id: 11, icon: "shield",
    name: "DNA/RNA Sequence Integrity Checker",
    description: "Detects invalid characters, incomplete records, and sequence-format inconsistencies.",
    phdApplication: "Prevents technical errors from affecting downstream viral genome analysis.",
    link: ""   // <-- paste the link of tool 11 here
  },
  {
    id: 12, icon: "question",
    name: "Ambiguous Nucleotide Detection Tool",
    description: "Identifies and quantifies ambiguous nucleotide positions such as N in genome sequences.",
    phdApplication: "Detects uncertain regions in viral consensus genomes and identifies incomplete sequencing positions.",
    link: ""   // <-- paste the link of tool 12 here
  },
  {
    id: 13, icon: "copy",
    name: "Duplicate Sequence Detection & Removal Tool",
    description: "Identifies identical or redundant sequencing records.",
    phdApplication: "Helps remove duplicated sequence records before certain downstream analyses.",
    link: ""   // <-- paste the link of tool 13 here
  },
  {
    id: 14, icon: "gauge",
    name: "Sequencing Read Quality Assessment Tool",
    description: "Evaluates read quality scores, nucleotide quality distributions, and sequencing errors.",
    phdApplication: "Assesses whether viral sequencing data are reliable enough for genome reconstruction.",
    link: ""   // <-- paste the link of tool 14 here
  },
  {
    id: 15, icon: "scissors",
    name: "Sequencing Adapter Detection & Removal Tool",
    description: "Identifies and removes sequencing adapters from raw reads.",
    phdApplication: "Prepares viral sequencing reads for accurate genome assembly and mapping.",
    link: ""   // <-- paste the link of tool 15 here
  },
  {
    id: 16, icon: "trim",
    name: "Low-Quality Read Trimming Tool",
    description: "Removes unreliable bases from sequencing reads according to quality thresholds.",
    phdApplication: "Reduces sequencing-related errors that could otherwise appear as false viral mutations.",
    link: ""   // <-- paste the link of tool 16 here
  },
  {
    id: 17, icon: "funnel",
    name: "Read Length & Quality Filtering Tool",
    description: "Filters reads according to minimum length and quality requirements.",
    phdApplication: "Selects suitable reads for viral genome assembly and variant detection.",
    link: ""   // <-- paste the link of tool 17 here
  },
  {
    id: 18, icon: "report",
    name: "Sequencing Quality Report Generator",
    description: "Combines quality-control reports from multiple samples into one summary.",
    phdApplication: "Compares sequencing quality across multiple viral samples or experimental batches.",
    link: ""   // <-- paste the link of tool 18 here
  },
  {
    id: 19, icon: "span",
    name: "Long-Read Sequencing Quality Analyzer",
    description: "Evaluates long-read sequencing quality, length distribution, and read characteristics.",
    phdApplication: "Useful when studying complex viral genomes or using Nanopore sequencing.",
    link: ""   // <-- paste the link of tool 19 here
  },
  {
    id: 20, icon: "scan-alert",
    name: "Sequencing Data Contamination Screening Tool",
    description: "Screens sequencing reads against reference databases to identify possible non-target organisms.",
    phdApplication: "Helps identify host-derived reads, bacterial contamination, and other unexpected sequences in viral samples.",
    link: ""   // <-- paste the link of tool 20 here
  },

  // ===== SECTOR 03 =====
  {
    id: 21, icon: "reads-contig",
    name: "Short-Read De Novo Genome Assembler",
    description: "Reconstructs genomic sequences from short sequencing reads without requiring a reference genome.",
    phdApplication: "Reconstructs viral genomes from Illumina sequencing data.",
    link: ""   // <-- paste the link of tool 21 here
  },
  {
    id: 22, icon: "long-reads",
    name: "Long-Read Genome Assembler",
    description: "Reconstructs genomic sequences using long sequencing reads.",
    phdApplication: "Helps reconstruct complex microbial and viral genomic regions.",
    link: ""   // <-- paste the link of tool 22 here
  },
  {
    id: 23, icon: "venn2",
    name: "Hybrid Genome Assembly Tool",
    description: "Combines short-read and long-read sequencing data to improve genome reconstruction.",
    phdApplication: "Useful when combining Illumina and Nanopore data for microbial genome studies.",
    link: ""   // <-- paste the link of tool 23 here
  },
  {
    id: 24, icon: "bacterium",
    name: "Bacterial Genome Assembly Tool",
    description: "Generates bacterial genome assemblies from short-read sequencing data.",
    phdApplication: "Useful for studying bacterial pathogens and their genomes when working with viral-bacterial interactions.",
    link: ""   // <-- paste the link of tool 24 here
  },
  {
    id: 25, icon: "overlap",
    name: "Advanced Long-Read Genome Reconstruction Tool",
    description: "Assembles genomes from long reads using specialized overlap-based algorithms.",
    phdApplication: "Supports complex microbial genome reconstruction and some large viral genome projects.",
    link: ""   // <-- paste the link of tool 25 here
  },
  {
    id: 26, icon: "metagenome",
    name: "Metagenomic Genome Assembly Tool",
    description: "Reconstructs genomic sequences from mixed-community sequencing data.",
    phdApplication: "Helps identify viral sequences in samples containing multiple microorganisms.",
    link: ""   // <-- paste the link of tool 26 here
  },
  {
    id: 27, icon: "virus",
    name: "Metagenomic Viral Genome Assembly Tool",
    description: "Reconstructs viral genomic sequences from metagenomic sequencing datasets.",
    phdApplication: "Useful for discovering previously uncharacterized viruses in environmental or clinical metagenomic datasets.",
    link: ""   // <-- paste the link of tool 27 here
  },
  {
    id: 28, icon: "rna",
    name: "RNA Virus Genome Assembly Tool",
    description: "Uses specialized approaches to reconstruct RNA viral genomes from sequencing reads.",
    phdApplication: "Helps reconstruct RNA virus genomes when a suitable reference is unavailable.",
    link: ""   // <-- paste the link of tool 28 here
  },
  {
    id: 29, icon: "transcript",
    name: "Transcriptome Assembly Tool",
    description: "Reconstructs transcript sequences from RNA sequencing data.",
    phdApplication: "Helps investigate viral transcripts and host transcriptional responses during infection.",
    link: ""   // <-- paste the link of tool 29 here
  },
  {
    id: 30, icon: "n50",
    name: "Genome Assembly Quality Assessment Tool",
    description: "Evaluates assembly continuity, contig numbers, N50, and other assembly statistics.",
    phdApplication: "Determines whether a reconstructed viral or microbial genome is sufficiently complete for downstream analysis.",
    link: ""   // <-- paste the link of tool 30 here
  },

  // ===== SECTOR 04 =====
  {
    id: 31, icon: "idsearch",
    name: "Unknown Genome Identification Tool",
    description: "Searches nucleotide sequences against reference databases to identify closely related organisms.",
    phdApplication: "Identifies unknown viral genomes and their closest known relatives.",
    link: ""   // <-- paste the link of tool 31 here
  },
  {
    id: 32, icon: "ladder",
    name: "Nucleotide Sequence Similarity Analyzer",
    description: "Compares DNA or RNA sequences and reports local alignment scores, identity, and coverage.",
    phdApplication: "Identifies similarities and differences between viral genome sequences.",
    link: ""   // <-- paste the link of tool 32 here
  },
  {
    id: 33, icon: "protein",
    name: "Protein Sequence Similarity Analyzer",
    description: "Compares protein sequences against reference protein databases.",
    phdApplication: "Identifies viral proteins by comparing their sequences with previously characterized proteins.",
    link: ""   // <-- paste the link of tool 33 here
  },
  {
    id: 34, icon: "database",
    name: "Large-Scale Protein & Genome Similarity Search Tool",
    description: "Performs rapid similarity searches across large biological sequence databases.",
    phdApplication: "Screens large collections of viral sequences to identify related viruses and conserved proteins.",
    link: ""   // <-- paste the link of tool 34 here
  },
  {
    id: 35, icon: "bolt",
    name: "Rapid Genome Similarity Estimator",
    description: "Estimates genomic similarity using k-mer-based methods.",
    phdApplication: "Quickly screens viral or microbial genomes before conducting detailed alignment.",
    link: ""   // <-- paste the link of tool 35 here
  },
  {
    id: 36, icon: "percent",
    name: "Average Nucleotide Identity Calculator",
    description: "Calculates ANI between bacterial and archaeal genome assemblies.",
    phdApplication: "Compares bacterial pathogens and identifies closely related strains.",
    link: ""   // <-- paste the link of tool 36 here
  },
  {
    id: 37, icon: "layers",
    name: "High-Speed Genome Identity Calculator",
    description: "Performs scalable ANI estimation across large genome collections.",
    phdApplication: "Supports large-scale comparison of microbial genomes and bacterial strains.",
    link: ""   // <-- paste the link of tool 37 here
  },
  {
    id: 38, icon: "orgchart",
    name: "Bacterial & Archaeal Taxonomic Classification Tool",
    description: "Assigns bacterial and archaeal genomes to taxonomic groups using genome-based reference frameworks.",
    phdApplication: "Helps characterize bacterial pathogens that may be relevant to viral coinfection studies.",
    link: ""   // <-- paste the link of tool 38 here
  },
  {
    id: 39, icon: "kmer",
    name: "K-mer-Based Microbial Taxonomic Classifier",
    description: "Classifies sequencing reads according to k-mer matches in reference databases.",
    phdApplication: "Helps identify viral and microbial components in mixed sequencing samples, subject to database coverage.",
    link: ""   // <-- paste the link of tool 39 here
  },
  {
    id: 40, icon: "translate",
    name: "Protein-Based Taxonomic Identification Tool",
    description: "Classifies sequencing reads using translated protein-level similarity.",
    phdApplication: "Helps detect divergent viral sequences that may be difficult to identify through nucleotide similarity alone.",
    link: ""   // <-- paste the link of tool 40 here
  },

  // ===== SECTOR 05 =====
  {
    id: 41, icon: "gene",
    name: "Open Reading Frame (ORF) Detection Tool",
    description: "Identifies potential coding regions based on start and stop codons in nucleotide sequences.",
    phdApplication: "Identifies candidate protein-coding regions in unknown viral genomes.",
    link: ""   // <-- paste the link of tool 41 here
  },
  {
    id: 42, icon: "bacterium-gene",
    name: "Bacterial Protein-Coding Gene Prediction Tool",
    description: "Predicts bacterial genes using prokaryotic gene recognition algorithms.",
    phdApplication: "Helps analyze bacterial genomes in studies of bacterial pathogens and viral coinfections.",
    link: ""   // <-- paste the link of tool 42 here
  },
  {
    id: 43, icon: "model",
    name: "Advanced Bacterial Gene Prediction Tool",
    description: "Predicts protein-coding genes using specialized bacterial genomic models.",
    phdApplication: "Provides an additional gene-prediction approach for bacterial reference genomes.",
    link: ""   // <-- paste the link of tool 43 here
  },
  {
    id: 44, icon: "exon",
    name: "Eukaryotic Gene Structure Prediction Tool",
    description: "Predicts genes, exons, and introns in eukaryotic genomes.",
    phdApplication: "Useful when studying fungal pathogens or eukaryotic host genomic responses.",
    link: ""   // <-- paste the link of tool 44 here
  },
  {
    id: 45, icon: "annotate",
    name: "Automated Bacterial Genome Annotation Tool",
    description: "Identifies bacterial genes and assigns structural and functional annotations.",
    phdApplication: "Characterizes bacterial genomes involved in virus-host or polymicrobial research.",
    link: ""   // <-- paste the link of tool 45 here
  },
  {
    id: 46, icon: "features",
    name: "Prokaryotic Genome Annotation Tool",
    description: "Identifies coding sequences, RNA genes, and other genomic features in prokaryotes.",
    phdApplication: "Helps understand bacterial genomic organization in microbial infection studies.",
    link: ""   // <-- paste the link of tool 46 here
  },
  {
    id: 47, icon: "pipeline",
    name: "NCBI Prokaryotic Genome Annotation Tool",
    description: "Performs standardized prokaryotic genome annotation using NCBI's annotation pipeline.",
    phdApplication: "Provides a reference annotation framework for bacterial genomes used in comparative studies.",
    link: ""   // <-- paste the link of tool 47 here
  },
  {
    id: 48, icon: "virus-check",
    name: "Viral Genome Annotation & Validation Tool",
    description: "Annotates viral genomic features and evaluates whether viral genome annotations are consistent with reference models.",
    phdApplication: "Helps identify viral genes, coding regions, and genomic features in supported viral groups.",
    link: ""   // <-- paste the link of tool 48 here
  },
  {
    id: 49, icon: "phage",
    name: "Bacteriophage Genome Annotation Tool",
    description: "Identifies and annotates genes in bacteriophage genomes.",
    phdApplication: "Helps investigate phage proteins, host interactions, and bacteriophage genomic organization.",
    link: ""   // <-- paste the link of tool 49 here
  },
  {
    id: 50, icon: "trna",
    name: "Transfer RNA Gene Identification Tool",
    description: "Detects tRNA genes and predicts their genomic locations.",
    phdApplication: "Helps investigate viral or microbial tRNA-like elements where relevant, and characterize tRNA genes in microbial genomes.",
    link: ""   // <-- paste the link of tool 50 here
  },

  // ===== SECTOR 06 =====
  {
    id: 51, icon: "protein-file",
    name: "Predicted Protein Sequence Extraction Tool",
    description: "Extracts translated protein sequences from annotated coding regions.",
    phdApplication: "Builds a protein dataset from an unknown viral genome for downstream characterization.",
    link: ""   // <-- paste the link of tool 51 here
  },
  {
    id: 52, icon: "family",
    name: "Protein Family Identification Tool",
    description: "Identifies protein families through sequence and profile-based comparisons.",
    phdApplication: "Determines whether an unknown viral protein belongs to a known functional protein family.",
    link: ""   // <-- paste the link of tool 52 here
  },
  {
    id: 53, icon: "domain",
    name: "Protein Functional Domain Identification Tool",
    description: "Detects conserved protein domains and functional signatures.",
    phdApplication: "Identifies domains associated with viral replication, proteolysis, structural proteins, and host interactions.",
    link: ""   // <-- paste the link of tool 53 here
  },
  {
    id: 54, icon: "motif",
    name: "Conserved Protein Motif Detection Tool",
    description: "Searches for conserved sequence motifs and protein signatures.",
    phdApplication: "Identifies potentially important residues and motifs in viral proteins.",
    link: ""   // <-- paste the link of tool 54 here
  },
  {
    id: 55, icon: "link",
    name: "Protein Orthology & Functional Annotation Tool",
    description: "Identifies orthologous protein groups and transfers supported functional annotations.",
    phdApplication: "Finds related proteins in other viruses and helps infer possible biological roles.",
    link: ""   // <-- paste the link of tool 55 here
  },
  {
    id: 56, icon: "puzzle",
    name: "Protein Enzyme Classification Tool",
    description: "Assigns potential enzyme classifications based on sequence and functional evidence.",
    phdApplication: "Helps identify viral enzymes such as proteases, polymerases, and other catalytic proteins.",
    link: ""   // <-- paste the link of tool 56 here
  },
  {
    id: 57, icon: "pathway",
    name: "Protein Metabolic & Pathway Association Tool",
    description: "Associates proteins with known biological pathways and functional classifications.",
    phdApplication: "Helps characterize host-associated pathways and microbial metabolism; its relevance to viral proteins depends on available annotations.",
    link: ""   // <-- paste the link of tool 57 here
  },
  {
    id: 58, icon: "flag",
    name: "Protein Signal Peptide Prediction Tool",
    description: "Predicts signal peptides that may direct proteins toward secretion pathways.",
    phdApplication: "Helps investigate viral proteins that interact with cellular secretory pathways.",
    link: ""   // <-- paste the link of tool 58 here
  },
  {
    id: 59, icon: "membrane",
    name: "Transmembrane Protein Structure Prediction Tool",
    description: "Predicts transmembrane regions and membrane topology.",
    phdApplication: "Particularly valuable for studying viral envelope proteins, membrane proteins, and viral entry-associated proteins.",
    link: ""   // <-- paste the link of tool 59 here
  },
  {
    id: 60, icon: "pin",
    name: "Protein Subcellular Localization Prediction Tool",
    description: "Predicts the likely cellular localization of proteins.",
    phdApplication: "Helps generate hypotheses about where viral proteins may interact with host cellular machinery.",
    link: ""   // <-- paste the link of tool 60 here
  },

  // ===== SECTOR 07 =====
  {
    id: 61, icon: "msa",
    name: "Multiple DNA/RNA Sequence Alignment Tool",
    description: "Aligns multiple nucleotide sequences to identify conserved and variable positions.",
    phdApplication: "Compares viral genomes from different strains and identifies conserved genomic regions.",
    link: ""   // <-- paste the link of tool 61 here
  },
  {
    id: 62, icon: "msa-blocks",
    name: "Multiple Protein Sequence Alignment Tool",
    description: "Aligns multiple protein sequences to identify conserved amino acids and sequence differences.",
    phdApplication: "Compares viral proteins and identifies conserved amino acid residues that may be important for their functions.",
    link: ""   // <-- paste the link of tool 62 here
  },
  {
    id: 63, icon: "msa-dense",
    name: "Large-Scale Multiple Sequence Alignment Tool",
    description: "Performs multiple sequence alignment for large collections of biological sequences.",
    phdApplication: "Analyzes hundreds or thousands of viral sequences from different isolates.",
    link: ""   // <-- paste the link of tool 63 here
  },
  {
    id: 64, icon: "synteny",
    name: "Pairwise Whole-Genome Alignment Tool",
    description: "Aligns two genomic sequences to identify matching and differing regions.",
    phdApplication: "Compares a viral genome with a reference genome to identify genomic differences.",
    link: ""   // <-- paste the link of tool 64 here
  },
  {
    id: 65, icon: "map-long",
    name: "Long-Sequence Genome Alignment Tool",
    description: "Maps long DNA or RNA sequences against reference sequences.",
    phdApplication: "Investigates large genomic regions and structural differences between viral genomes.",
    link: ""   // <-- paste the link of tool 65 here
  },
  {
    id: 66, icon: "conserved",
    name: "Conserved Genomic Region Identification Tool",
    description: "Identifies conserved blocks and locally rearranged regions across multiple genomes.",
    phdApplication: "Identifies genomic regions preserved across viral strains and potential targets for further investigation.",
    link: ""   // <-- paste the link of tool 66 here
  },
  {
    id: 67, icon: "shuffle",
    name: "Genome Structural Rearrangement Detection Tool",
    description: "Detects genomic inversions, insertions, deletions, and rearrangements.",
    phdApplication: "Helps study structural genomic changes in microorganisms and viruses with suitable genomic architecture.",
    link: ""   // <-- paste the link of tool 67 here
  },
  {
    id: 68, icon: "venn3",
    name: "Bacterial Core Genome Identification Tool",
    description: "Identifies genes shared by a collection of bacterial genomes.",
    phdApplication: "Helps characterize bacterial populations associated with viral infection research.",
    link: ""   // <-- paste the link of tool 68 here
  },
  {
    id: 69, icon: "pangenome",
    name: "Pangenome & Gene Presence/Absence Analysis Tool",
    description: "Identifies core and accessory genes across multiple bacterial genomes.",
    phdApplication: "Useful for comparing bacterial pathogens and studying microbial diversity in coinfection research.",
    link: ""   // <-- paste the link of tool 69 here
  },
  {
    id: 70, icon: "ortholog",
    name: "Orthologous Gene Identification Across Organisms",
    description: "Identifies evolutionarily related genes across different organisms.",
    phdApplication: "Helps investigate conserved viral proteins and possible evolutionary relationships between related organisms.",
    link: ""   // <-- paste the link of tool 70 here
  },

  // ===== SECTOR 08 =====
  {
    id: 71, icon: "tree",
    name: "Maximum-Likelihood Phylogenetic Tree Builder",
    description: "Reconstructs evolutionary trees using maximum-likelihood methods.",
    phdApplication: "Investigates relationships between viral strains and identifies evolutionary clusters.",
    link: ""   // <-- paste the link of tool 71 here
  },
  {
    id: 72, icon: "radial-tree",
    name: "Advanced Phylogenetic Reconstruction Tool",
    description: "Performs advanced maximum-likelihood phylogenetic inference.",
    phdApplication: "Provides an alternative approach for analyzing complex viral evolutionary datasets.",
    link: ""   // <-- paste the link of tool 72 here
  },
  {
    id: 73, icon: "tree-fast",
    name: "Rapid Phylogenetic Tree Construction Tool",
    description: "Builds approximate phylogenetic trees from large sequence alignments.",
    phdApplication: "Quickly explores relationships among large collections of viral sequences.",
    link: ""   // <-- paste the link of tool 73 here
  },
  {
    id: 74, icon: "sliders",
    name: "Evolutionary Substitution Model Selection Tool",
    description: "Evaluates nucleotide or protein substitution models for phylogenetic analysis.",
    phdApplication: "Helps select appropriate evolutionary models when constructing viral phylogenetic trees.",
    link: ""   // <-- paste the link of tool 74 here
  },
  {
    id: 75, icon: "eye",
    name: "Phylogenetic Tree Visualization & Annotation Tool",
    description: "Displays, annotates, and explores phylogenetic trees.",
    phdApplication: "Helps present relationships between viral isolates, strains, and variants in scientific publications.",
    link: ""   // <-- paste the link of tool 75 here
  },
  {
    id: 76, icon: "selection",
    name: "Molecular Selection Pressure Analysis Tool",
    description: "Tests evolutionary hypotheses about positive, negative, and other forms of selection.",
    phdApplication: "Investigates whether viral proteins are evolving under selective pressure.",
    link: ""   // <-- paste the link of tool 76 here
  },
  {
    id: 77, icon: "codons",
    name: "Codon-Based Molecular Evolution Analysis Tool",
    description: "Analyzes evolutionary changes at the codon level and estimates synonymous and nonsynonymous substitution patterns.",
    phdApplication: "Helps investigate evolutionary pressures acting on viral protein-coding genes.",
    link: ""   // <-- paste the link of tool 77 here
  },
  {
    id: 78, icon: "hourglass",
    name: "Bayesian Phylogenetic & Evolutionary Dating Tool",
    description: "Estimates evolutionary relationships and divergence times using Bayesian statistical methods.",
    phdApplication: "Investigates the timing of viral diversification when suitable temporal data are available.",
    link: ""   // <-- paste the link of tool 78 here
  },
  {
    id: 79, icon: "clock",
    name: "Time-Resolved Phylogenetic Analysis Tool",
    description: "Integrates sampling dates into phylogenetic analyses to estimate evolutionary timelines.",
    phdApplication: "Studies the temporal evolution of viral lineages and their spread.",
    link: ""   // <-- paste the link of tool 79 here
  },
  {
    id: 80, icon: "globe",
    name: "Pathogen Evolution & Phylogeographic Analysis Tool",
    description: "Analyzes pathogen evolution and geographic relationships using genomic and epidemiological metadata.",
    phdApplication: "Investigates viral lineage circulation, geographic spread, and evolutionary patterns.",
    link: ""   // <-- paste the link of tool 80 here
  },

  // ===== SECTOR 09 =====
  {
    id: 81, icon: "pileup",
    name: "Sequencing Read-to-Reference Genome Mapper",
    description: "Maps sequencing reads against a reference genome.",
    phdApplication: "Maps viral sequencing reads to a reference genome to investigate mutations and genomic coverage.",
    link: ""   // <-- paste the link of tool 81 here
  },
  {
    id: 82, icon: "align-down",
    name: "Short-Read Sequence Alignment Tool",
    description: "Aligns short sequencing reads to reference genomes using efficient alignment algorithms.",
    phdApplication: "Supports viral genome mapping and downstream variant analysis.",
    link: ""   // <-- paste the link of tool 82 here
  },
  {
    id: 83, icon: "coverage",
    name: "Genome Alignment File Processing & Coverage Analyzer",
    description: "Processes SAM/BAM alignment files and calculates mapping and coverage statistics.",
    phdApplication: "Examines viral genome coverage and identifies regions with insufficient sequencing support.",
    link: ""   // <-- paste the link of tool 83 here
  },
  {
    id: 84, icon: "snp",
    name: "SNP & Small Insertion/Deletion Detection Tool",
    description: "Identifies single nucleotide polymorphisms and small insertions or deletions.",
    phdApplication: "Detects genomic mutations between viral isolates and reference sequences.",
    link: ""   // <-- paste the link of tool 84 here
  },
  {
    id: 85, icon: "dice",
    name: "Bayesian Genetic Variant Detection Tool",
    description: "Identifies genetic variants using probabilistic statistical methods.",
    phdApplication: "Investigates genetic differences between microbial and viral samples.",
    link: ""   // <-- paste the link of tool 85 here
  },
  {
    id: 86, icon: "rare",
    name: "Low-Frequency Mutation Detection Tool",
    description: "Detects variants present at low frequencies within sequencing populations.",
    phdApplication: "Helps investigate viral within-host diversity and low-frequency variants in appropriate sequencing datasets.",
    link: ""   // <-- paste the link of tool 86 here
  },
  {
    id: 87, icon: "mutation",
    name: "Mutation Functional Effect Annotation Tool",
    description: "Annotates genetic variants and predicts their potential effects on coding sequences and proteins.",
    phdApplication: "Determines whether viral mutations may cause amino acid substitutions or affect protein structure.",
    link: ""   // <-- paste the link of tool 87 here
  },
  {
    id: 88, icon: "branch",
    name: "Advanced Genetic Variant Consequence Predictor",
    description: "Predicts the consequences of variants across genomic features and transcripts.",
    phdApplication: "Supports detailed investigation of mutations in annotated microbial and host genomes.",
    link: ""   // <-- paste the link of tool 88 here
  },
  {
    id: 89, icon: "clusters",
    name: "Microbial Population Structure & Strain Clustering Tool",
    description: "Analyzes genomic distances and population structure among microbial strains.",
    phdApplication: "Helps characterize bacterial populations and investigate genomic diversity in mixed microbial studies.",
    link: ""   // <-- paste the link of tool 89 here
  },
  {
    id: 90, icon: "manhattan",
    name: "Microbial Genome-Wide Association Analysis Tool",
    description: "Identifies statistical associations between genomic variations and microbial phenotypes.",
    phdApplication: "Helps investigate relationships between microbial genetic variation and phenotypes, including antimicrobial resistance.",
    link: ""   // <-- paste the link of tool 90 here
  },

  // ===== SECTOR 10 =====
  {
    id: 91, icon: "virus-search",
    name: "Viral Sequence Identification in Metagenomic Samples",
    description: "Detects candidate viral sequences in complex metagenomic datasets.",
    phdApplication: "Helps discover potentially unknown viruses in clinical or environmental samples.",
    link: ""   // <-- paste the link of tool 91 here
  },
  {
    id: 92, icon: "virus-class",
    name: "Viral Genome Identification & Classification Tool",
    description: "Identifies viral genomic sequences and distinguishes them from non-viral sequences using reference databases and classification models.",
    phdApplication: "Helps identify viral candidates and characterize viral diversity in mixed samples.",
    link: ""   // <-- paste the link of tool 92 here
  },
  {
    id: 93, icon: "virus-quality",
    name: "Viral Genome Completeness & Quality Assessment Tool",
    description: "Evaluates viral genome completeness, contamination, and quality using viral reference information.",
    phdApplication: "Determines whether reconstructed viral genomes are suitable for comparative and evolutionary analyses.",
    link: ""   // <-- paste the link of tool 93 here
  },
  {
    id: 94, icon: "virus-annot",
    name: "Viral Genome Identification & Functional Annotation Tool",
    description: "Detects viral sequences and predicts viral genomic features and functional characteristics.",
    phdApplication: "Helps characterize viral contigs and investigate potential viral genes in metagenomic datasets.",
    link: ""   // <-- paste the link of tool 94 here
  },
  {
    id: 95, icon: "prophage",
    name: "Bacterial Prophage Region Identification Tool",
    description: "Detects integrated bacteriophage sequences within bacterial genomes.",
    phdApplication: "Investigates prophage-mediated genetic changes and potential phage–bacterium interactions.",
    link: ""   // <-- paste the link of tool 95 here
  },
  {
    id: 96, icon: "pill",
    name: "Antimicrobial Resistance Gene Detection Tool",
    description: "Identifies known antimicrobial resistance genes and associated genetic markers.",
    phdApplication: "Helps characterize resistant bacterial pathogens in studies involving viral and bacterial coinfections.",
    link: ""   // <-- paste the link of tool 96 here
  },
  {
    id: 97, icon: "skull",
    name: "Bacterial Virulence Gene Identification Tool",
    description: "Identifies known genes associated with bacterial pathogenicity and virulence.",
    phdApplication: "Supports investigations of bacterial pathogenicity in mixed infections and host–pathogen studies.",
    link: ""   // <-- paste the link of tool 97 here
  },
  {
    id: 98, icon: "plasmid",
    name: "Plasmid Identification & Characterization Tool",
    description: "Identifies plasmid sequences and characterizes plasmid-associated features.",
    phdApplication: "Investigates mobile genetic elements and bacterial genetic diversity in infection-related studies.",
    link: ""   // <-- paste the link of tool 98 here
  },
  {
    id: 99, icon: "crispr",
    name: "CRISPR-Cas System Identification & Classification Tool",
    description: "Detects CRISPR arrays and associated Cas systems in microbial genomes.",
    phdApplication: "Helps investigate bacterial antiviral defense mechanisms and bacteriophage–host interactions.",
    link: ""   // <-- paste the link of tool 99 here
  },
  {
    id: 100, icon: "transposon",
    name: "Mobile Genetic Element & Insertion Sequence Detection Tool",
    description: "Identifies insertion sequences and other mobile genetic elements in microbial genomes.",
    phdApplication: "Helps investigate genomic plasticity and the movement of genetic elements in microbial populations.",
    link: ""   // <-- paste the link of tool 100 here
  },
];

// =====================================================
// SECTORS (the 10 modules of your document)
// Each sector has: short name, full title, level, color, icon, card text, objective, software list, and 'what you will gain'.
// =====================================================
const SECTORS = [
  { short: "Genome Fundamentals", title: "Genome Fundamentals & Sequence Handling", level: "Beginner", color: "#1769AA", icon: "dna", desc: "Download, open, and validate genomes, then calculate their basic characteristics.", objective: "Learn to work with the genome itself and understand its components before starting any advanced analysis.", software: ["Biopython", "pyfaidx", "SeqKit", "NCBI Datasets API", "Plotly"], gain: "By the end, you should be able to download an unknown viral genome, open it, validate it, calculate its basic characteristics, and prepare it for further investigation." },
  { short: "Quality Control", title: "Sequencing Data Quality Control & Preprocessing", level: "Beginner → Intermediate", color: "#16A6A1", icon: "shield", desc: "Understand sequencing quality, identify unreliable data, and prepare reads for genome reconstruction.", objective: "Understand sequencing quality, identify unreliable data, and prepare sequencing reads for genome reconstruction.", software: ["Biopython", "FastQC", "fastp", "Cutadapt", "MultiQC", "NanoPlot", "Kraken2"], gain: "You will understand FASTQ files, sequencing quality scores, adapters, low-quality reads, and the difference between reliable and unreliable sequencing data." },
  { short: "Genome Assembly", title: "Genome Assembly & Reconstruction", level: "Intermediate", color: "#3A7BD5", icon: "reads-contig", desc: "Reconstruct complete or partial microbial and viral genomes from sequencing reads.", objective: "Reconstruct complete or partial microbial and viral genomes from sequencing reads.", software: ["SPAdes", "Flye", "Unicycler", "Canu", "MEGAHIT", "metaviralSPAdes", "IVA", "Trinity", "QUAST"], gain: "You will understand de novo assembly, reference-guided reconstruction, contigs, scaffolds, assembly quality, and the challenges of reconstructing viral genomes." },
  { short: "Identification & Taxonomy", title: "Genome Identification & Taxonomic Classification", level: "Intermediate", color: "#0F8B8D", icon: "idsearch", desc: "Identify unknown genomes, find their closest relatives, and establish their taxonomic classification.", objective: "Identify unknown microbial and viral genomes, determine their similarity to known organisms, and establish their taxonomic classification.", software: ["BLASTN", "BLASTP", "MMseqs2", "Mash", "FastANI", "skani", "GTDB-Tk", "Kraken2", "Kaiju"], gain: "You will be able to distinguish between sequence similarity, genome identity, and taxonomic classification. These are different scientific concepts, and understanding them is essential when studying emerging or previously unidentified viruses." },
  { short: "ORFs & Annotation", title: "ORF Detection, Gene Prediction & Genome Annotation", level: "Intermediate → Advanced", color: "#5568C8", icon: "gene", desc: "Identify potential genes, coding regions, and structural genomic features.", objective: "Identify potential genes, coding regions, and structural genomic features.", software: ["NCBI ORFfinder", "Prodigal", "GeneMarkS-2", "BRAKER3", "Bakta", "Prokka", "NCBI PGAP", "VADR", "Pharokka", "tRNAscan-SE"], gain: "You will understand the difference between ORF detection, gene prediction, structural genome annotation, and functional genome annotation. This distinction is fundamental to doctoral research, especially when investigating unknown viral proteins." },
  { short: "Protein Analysis", title: "Protein Identification & Functional Characterization", level: "Advanced", color: "#7A5AC8", icon: "protein", desc: "Identify encoded proteins and investigate their functions, domains, structures, and properties.", objective: "Identify the proteins encoded by predicted genes and investigate their possible molecular functions, domains, structures, and biological properties.", software: ["Biopython", "InterProScan", "HMMER", "eggNOG-mapper", "SignalP", "DeepTMHMM", "PSORTb", "ColabFold"], gain: "You will start connecting genomic information with molecular virology: viral polymerases, proteases, capsid, envelope, spike, membrane-associated, and host-interacting proteins. For example, you can translate an uncharacterized ORF, search for homologous proteins, identify conserved domains, predict transmembrane regions, and formulate a hypothesis about its function. Remember that computational predictions require experimental validation before confirming a protein's biological activity." },
  { short: "Comparative Genomics", title: "Comparative Genomics & Multiple Sequence Alignment", level: "Advanced", color: "#B7791F", icon: "msa", desc: "Compare genomes to find conserved regions, mutations, insertions, deletions, and rearrangements.", objective: "Compare viral and microbial genomes to identify conserved regions, mutations, insertions, deletions, and genomic rearrangements.", software: ["MAFFT", "MUSCLE5", "Clustal Omega", "MUMmer4", "minimap2", "progressiveMauve", "Panaroo", "Roary", "OrthoFinder"], gain: "You will be able to investigate which regions of a viral genome are highly conserved, which genes differ between two strains, whether there are insertions or deletions, which amino acid positions are conserved in a viral protein, and which genomic regions could be interesting for further antiviral research." },
  { short: "Phylogenetics", title: "Phylogenetic Analysis & Molecular Evolution", level: "Advanced → Expert", color: "#2E8B57", icon: "tree", desc: "Reconstruct evolutionary relationships and study how viruses change and diversify over time.", objective: "Reconstruct evolutionary relationships and investigate how viruses change and diversify over time.", software: ["IQ-TREE 3", "RAxML-NG", "FastTree", "ModelTest-NG", "iTOL", "HyPhy", "PAML", "BEAST 2", "TreeTime", "Nextstrain Augur"], gain: "You will understand phylogenetic relationships, evolutionary divergence, positive and negative selection, synonymous and nonsynonymous mutations, molecular evolution, time-scaled trees, and viral lineage evolution. For example, you could investigate whether mutations in a viral surface protein are associated with evolutionary selection and occur in regions involved in host-cell interactions." },
  { short: "Variants & Population", title: "Genome Variants, Mutations & Population Genomics", level: "Expert", color: "#C0504D", icon: "snp", desc: "Identify mutations, characterize their consequences, and study genetic diversity in populations.", objective: "Identify genomic mutations, characterize their potential consequences, and study genetic diversity within viral and microbial populations.", software: ["BWA-MEM2", "Bowtie2", "SAMtools", "BCFtools", "FreeBayes", "LoFreq", "SnpEff", "Ensembl VEP", "PopPUNK", "pyseer"], gain: "You will learn how to investigate SNPs and indels, amino acid substitutions, synonymous and nonsynonymous mutations, within-host viral diversity, low-frequency viral variants, mutation annotation, microbial population structure, and potential genotype–phenotype relationships." },
  { short: "Advanced Virology", title: "Advanced Virology & Specialized Microbial Genomics", level: "Expert", color: "#102A43", icon: "virus", desc: "Explore viral identity and quality, host interactions, pathogenicity, resistance, and mobile elements.", objective: "Investigate specialized genomic features associated with viral identity, viral genome quality, host interactions, microbial pathogenicity, antimicrobial resistance, and mobile genetic elements.", software: ["VirSorter2", "geNomad", "CheckV", "VIBRANT", "PHASTER", "AMRFinderPlus", "VFDB/VFanalyzer", "MOB-suite", "CRISPRCasTyper", "ISEScan"], gain: "" }
];

// =====================================================
// END OF THE EDITABLE SECTION (you should not need to change anything below)
// =====================================================

// ---------- Icons (24x24 line icons; every tool uses one of these by name) ----------
const VIRUS = '<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>';
const MINI_VIRUS = '<g transform="scale(.62)" stroke-width="2.8">' + VIRUS + '</g>';
const FILE = '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>';
const ICONS = {
  // general / site icons
  dna: '<path d="M8 3c0 6 8 6 8 9s-8 3-8 9M16 3c0 6-8 6-8 9s8 3 8 9M9 7h6M9 17h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  book: '<path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6M20 4v14h-6"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
  virus: VIRUS,
  // Sector 1 - genome fundamentals
  "file-check": FILE + '<path d="M9 14l2 2 4-4"/>',
  ruler: '<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
  pie: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',
  composition: '<rect x="3" y="9" width="18" height="6" rx="1"/><path d="M8 9v6M13 9v6M17 9v6"/>',
  revcomp: '<path d="M4 8h14M15 5l3 3-3 3M20 16H6M9 13l-3 3 3 3"/>',
  stats: '<path d="M18 5H7l6 7-6 7h11"/>',
  download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/>',
  idcard: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M5.5 16c.6-2 6.4-2 7 0M14 10h4M14 14h4"/>',
  convert: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M14 6.5h4v4M10 17.5H6v-4"/>',
  hist: '<path d="M3 20h18M6 20v-5M10 20v-10M14 20v-7M18 20v-4"/>',
  // Sector 2 - quality control
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>',
  gauge: '<path d="M4 18a8 8 0 1116 0M12 18l4-6"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8l11 9M8.5 16l11-9"/>',
  trim: '<path d="M3 12h3M18 12h3" stroke-dasharray="1.5 2"/><path d="M6 12h12M8 6v12M16 6v12"/>',
  funnel: '<path d="M3 4h18l-7 8v7l-4 2v-9z"/>',
  report: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 17v-3M12 17v-5M15 17v-2"/>',
  span: '<path d="M3 12h18M3 8v8M21 8v8"/>',
  "scan-alert": '<circle cx="10" cy="10" r="6"/><path d="M21 21l-6.5-6.5M10 7v3.2M10 12.6h.01"/>',
  // Sector 3 - assembly
  "reads-contig": '<path d="M4 5h6M8 9h6M12 13h6"/><path d="M4 19h16"/>',
  "long-reads": '<path d="M3 5h16M5 9h16M3 13h14"/><path d="M3 19h18"/>',
  venn2: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  bacterium: '<rect x="4" y="8" width="16" height="8" rx="4"/><path d="M20 12h2M2 12h2M9 12h.01M12 12h.01M15 12h.01"/>',
  overlap: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M6.6 10.6l3.8-3.2M6.6 13.4l3.8 3.2M13.6 7.4l3.8 3.2M13.6 16.6l3.8-3.2"/>',
  metagenome: '<circle cx="7" cy="8" r="2.5"/><circle cx="16" cy="7" r="2"/><circle cx="12" cy="16" r="3"/><circle cx="19" cy="16" r="1.5"/>',
  rna: MINI_VIRUS + '<path d="M7 21c2-4 4-4 6 0s4 4 6 0"/>',
  transcript: '<path d="M3 15c2-6 4-6 6 0s4 6 6 0"/><path d="M18 9l3 3-3 3"/>',
  n50: '<path d="M3 15h18v5H3z"/><path d="M7 15v2M11 15v3M15 15v2M19 15v3"/><path d="M8 8l3 3 5-6"/>',
  // Sector 4 - identification & taxonomy
  idsearch: '<circle cx="10" cy="10" r="6"/><path d="M21 21l-6-6M8.5 8.5a1.5 1.5 0 013 .3c0 1-1.5 1.2-1.5 2.2M10 13h.01"/>',
  ladder: '<path d="M4 8h16M4 16h16M8 8v8M12 8v8M16 8v8"/>',
  protein: '<circle cx="6" cy="7" r="2.5"/><circle cx="15" cy="6" r="2.5"/><circle cx="18" cy="15" r="2.5"/><circle cx="8" cy="17" r="2.5"/><path d="M8.5 6.8l4-.5M16.3 8.4l1 4.2M15.5 15.5l-5 1.2M7 14.5l-.6-5"/>',
  database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  bolt: '<path d="M13 2L5 14h6l-1 8 9-12h-6z"/>',
  percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/>',
  orgchart: '<rect x="9" y="3" width="6" height="4" rx="1"/><rect x="3" y="17" width="6" height="4" rx="1"/><rect x="15" y="17" width="6" height="4" rx="1"/><path d="M12 7v5M6 17v-5h12v5"/>',
  kmer: '<rect x="3" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><path d="M5.5 8v4l6.5 3 6.5-3V8M12 15v6"/>',
  translate: '<path d="M4 7h6M4 12h6M4 17h6"/><path d="M13 12h7M17 8l4 4-4 4"/>',
  // Sector 5 - ORFs & annotation
  gene: '<path d="M3 8h12l6 4-6 4H3z"/>',
  "bacterium-gene": '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 12h9M13 9l3 3-3 3"/>',
  model: '<path d="M3 20h18M4 20c3 0 4-14 8-14s5 14 8 14"/>',
  exon: '<rect x="2" y="12" width="5" height="5" rx="1"/><rect x="17" y="12" width="5" height="5" rx="1"/><path d="M7 14l5-6 5 6"/>',
  annotate: '<path d="M4 6h12M4 11h7M4 16h4"/><path d="M13 20l1-3.5 6-6 2.5 2.5-6 6z"/>',
  features: '<path d="M4 6h3M10 6h10M4 12h3M10 12h10M4 18h3M10 18h10"/>',
  pipeline: '<circle cx="5" cy="12" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/><path d="M7.5 12h2M14.5 12h2"/>',
  "virus-check": MINI_VIRUS + '<path d="M11 19l3 3 7-8"/>',
  phage: '<path d="M12 2l5 3v5l-5 3-5-3V5z"/><path d="M12 13v5M8 21l4-3 4 3"/>',
  trna: '<path d="M12 22v-6"/><circle cx="12" cy="13" r="3"/><circle cx="5.5" cy="9" r="2.5"/><circle cx="18.5" cy="9" r="2.5"/><circle cx="12" cy="4.5" r="2"/>',
  // Sector 6 - proteins
  "protein-file": FILE + '<circle cx="9.5" cy="13" r="1.3"/><circle cx="14.5" cy="12" r="1.3"/><circle cx="12" cy="17" r="1.3"/>',
  family: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><circle cx="12" cy="14" r="2"/><path d="M12 7.5V12M10.5 15.5l-4 2M13.5 15.5l4 2"/>',
  domain: '<path d="M3 12h18"/><rect x="5" y="8" width="6" height="8" rx="1"/><rect x="14" y="9" width="5" height="6" rx="1"/>',
  motif: '<path d="M5 6v12M19 6v12M5 6h3M5 18h3M19 6h-3M19 18h-3M9 12h6"/>',
  link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  puzzle: '<path d="M10 4a2 2 0 114 0v2h4v4h-2a2 2 0 100 4h2v4h-4v-2a2 2 0 10-4 0v2H6v-4h2a2 2 0 100-4H6V6h4z"/>',
  pathway: '<circle cx="4.5" cy="12" r="2"/><circle cx="19.5" cy="5" r="2"/><circle cx="19.5" cy="19" r="2"/><path d="M6.5 12H10l4-7h3.5M10 12l4 7h3.5"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  membrane: '<path d="M2 8h6M16 8h6M2 16h6M16 16h6"/><rect x="8" y="3" width="8" height="18" rx="4"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  // Sector 7 - comparative genomics
  msa: '<path d="M3 5h8M14 5h7M3 10h4M10 10h11M3 15h10M16 15h5M3 20h7M13 20h8"/>',
  "msa-blocks": '<path d="M3 5.5h3M8 5.5h3M13 5.5h3M18 5.5h3M3 10.5h3M13 10.5h3M18 10.5h3M3 15.5h3M8 15.5h3M18 15.5h3M3 20.5h3M8 20.5h3M13 20.5h3"/>',
  "msa-dense": '<path d="M3 4h18M3 8h18M3 12h18M3 16h18M3 20h18"/><rect x="10" y="2" width="4" height="20" rx="1"/>',
  synteny: '<path d="M3 5h18M3 19h18M7 5l2 14M17 5l-2 14M12 5v14"/>',
  "map-long": '<path d="M3 20h18M4 9h13M8 14h12"/><path d="M12 9v11" stroke-dasharray="1.5 2"/>',
  conserved: '<path d="M3 7h18M3 12h18M3 17h18"/><rect x="9" y="4" width="6" height="16" rx="1"/>',
  shuffle: '<path d="M3 7h4c4 0 6 10 10 10h4M3 17h4c1.5 0 2.7-1.5 3.7-3.3M21 7h-4c-1.5 0-2.7 1.5-3.7 3.3M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  venn3: '<circle cx="9" cy="9" r="5.5"/><circle cx="15" cy="9" r="5.5"/><circle cx="12" cy="15" r="5.5"/>',
  pangenome: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>',
  ortholog: '<path d="M3 4h12l4 3-4 3H3z"/><path d="M21 14H9l-4 3 4 3h12z"/>',
  // Sector 8 - phylogenetics & evolution
  tree: '<path d="M3 12h4M7 7v10M7 7h4M11 4v6M11 4h10M11 10h10M7 17h14"/>',
  "radial-tree": '<circle cx="12" cy="12" r="2"/><path d="M12 10V4.3M13.7 13l4.8 2.8M10.3 13l-4.8 2.8"/><circle cx="12" cy="3" r="1.3"/><circle cx="19.3" cy="16.3" r="1.3"/><circle cx="4.7" cy="16.3" r="1.3"/>',
  "tree-fast": '<path d="M3 12h3M6 7v10M6 7h4M6 17h4"/><path d="M18 3l-3 9h5l-3 9"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  selection: '<path d="M7 20V6M3 10l4-4 4 4M17 4v14M13 14l4 4 4-4"/>',
  codons: '<rect x="3" y="8" width="5" height="8" rx="1"/><rect x="9.5" y="8" width="5" height="8" rx="1"/><rect x="16" y="8" width="5" height="8" rx="1"/>',
  hourglass: '<path d="M6 3h12M6 21h12M7 3v3l5 6-5 6v3M17 3v3l-5 6 5 6v3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  // Sector 9 - variants & population genomics
  pileup: '<path d="M3 19h18M4 6h6M8 10h8M14 14h6"/>',
  "align-down": '<path d="M4 5h5M10 5h4M7 10h6M15 10h5"/><path d="M12 14v6M9 17l3 3 3-3"/>',
  coverage: '<path d="M3 20V14h4V8h4V5h4v6h4v9z"/>',
  snp: '<path d="M3 12h4M17 12h4"/><rect x="8" y="8" width="8" height="8" rx="1.5"/><path d="M12 3v3M12 18v3"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r=".9"/><circle cx="15" cy="9" r=".9"/><circle cx="9" cy="15" r=".9"/><circle cx="15" cy="15" r=".9"/><circle cx="12" cy="12" r=".9"/>',
  rare: '<circle cx="10" cy="10" r="6"/><path d="M21 21l-6-6M8 12.5v-3M10 12.5v-5.5M12 12.5v-1.5"/>',
  mutation: '<circle cx="12" cy="12" r="8"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 5-8 3-12 7"/>',
  clusters: '<circle cx="6" cy="7" r="2"/><circle cx="9" cy="10" r="2"/><circle cx="4.5" cy="11" r="1.5"/><circle cx="17" cy="15" r="2"/><circle cx="14.5" cy="18.5" r="1.5"/><circle cx="19" cy="18.5" r="1.5"/>',
  manhattan: '<path d="M3 20h18"/><circle cx="5" cy="17" r=".9"/><circle cx="8" cy="15" r=".9"/><circle cx="11" cy="7" r=".9"/><circle cx="11" cy="12" r=".9"/><circle cx="14" cy="17" r=".9"/><circle cx="17" cy="14" r=".9"/><circle cx="20" cy="16" r=".9"/>',
  // Sector 10 - advanced virology & microbial genomics
  "virus-search": MINI_VIRUS + '<circle cx="16" cy="16" r="4"/><path d="M19 19l3 3"/>',
  "virus-class": MINI_VIRUS + '<path d="M17 11v3M14 18h6M14 18v3M20 18v3"/>',
  "virus-quality": MINI_VIRUS + '<path d="M10 22a6 6 0 0112 0M16 22l3-4"/>',
  "virus-annot": MINI_VIRUS + '<path d="M8 22h11l3-2.5-3-2.5H8z"/>',
  prophage: '<circle cx="12" cy="12" r="8"/><rect x="9" y="2" width="6" height="4" rx="1" fill="currentColor"/>',
  pill: '<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>',
  skull: '<path d="M12 3a8 8 0 00-5 14v3h10v-3a8 8 0 00-5-14z"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><path d="M10 20v-2M14 20v-2"/>',
  plasmid: '<circle cx="10" cy="14" r="6"/><path d="M16 6h5M18.5 3.5L21 6l-2.5 2.5"/>',
  crispr: '<path d="M2 12h20"/><path d="M5 8l3 4-3 4-3-4z"/><path d="M11.5 9h3v6h-3z"/><path d="M19 8l3 4-3 4-3-4z"/>',
  transposon: '<path d="M3 18h6M15 18h6"/><rect x="9" y="15" width="6" height="6"/><path d="M12 12V4M9 7l3-3 3 3"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.dna}</svg>`;
const DEFAULT_ICON = "assets/default-icon.svg";

// ---------- Build the tool list (adds sector info to every tool) ----------
const genomeTools = TOOLS.map(t => {
  const sectorId = Math.ceil(t.id / TOOLS_PER_SECTOR);
  const s = SECTORS[sectorId - 1];
  const tool = Object.assign({}, t, { sectorId, category: s.short });
  // Text used by the search box (built once)
  tool._search = [tool.name, tool.description, tool.phdApplication, s.short, s.title, s.software.join(" "), s.objective, "tool " + tool.id, "sector " + sectorId].join(" ").toLowerCase();
  return tool;
});

// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
// A link counts as "ready" when the link field is not empty (javascript:/data: links are ignored for safety)
const safeUrl = u => { const s = String(u || "").trim(); return /^(javascript|data|vbscript):/i.test(s) ? "" : s; };
const isReady = t => !!safeUrl(t.link);
const linkAttrs = u => /^https?:\/\//i.test(u) ? ' target="_blank" rel="noopener noreferrer"' : "";
const state = { q: "", sector: "all", link: "all", sort: "default" };
let terms = [];

function hl(text) {
  let out = esc(text);
  terms.forEach(w => { out = out.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); });
  return out;
}
function iconHTML(t) {
  // Optional custom image: add  image: "assets/my-icon.svg"  to a tool. Otherwise the built-in icon is used.
  if (t.image) return `<img src="${esc(t.image)}" alt="" onerror="this.onerror=null;this.src='${DEFAULT_ICON}'">`;
  return svg(t.icon);
}

// ---------- Static sections ----------
function buildStatic() {
  const total = genomeTools.length, ready = genomeTools.filter(isReady).length;
  const pct = total ? Math.round(ready / total * 100) : 0;
  $("#hs-tools").textContent = total; $("#hs-sectors").textContent = SECTORS.length;
  $("#d-total").textContent = total; $("#d-sectors").textContent = SECTORS.length;
  $("#d-avail").textContent = ready; $("#d-soon").textContent = total - ready;
  $("#d-pct").textContent = pct + "%"; $("#d-bar").style.width = pct + "%";
  $("#year").textContent = new Date().getFullYear();

  const feats = [["search", "Discover", `Explore ${total} genome analysis tools organized into ${SECTORS.length} scientific categories.`], ["book", "Understand", "Learn the scientific purpose, functions, and applications of each tool."], ["flask", "Apply", "Understand how each tool can contribute to practical research projects and PhD-level investigations."]];
  $("#features").innerHTML = feats.map(f => `<div class="box reveal"><div class="ico">${svg(f[0])}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join("");

  $("#sector-grid").innerHTML = SECTORS.map((s, i) => `<article class="scard reveal" style="--accent:${s.color}"><div class="ico">${svg(s.icon)}</div><span class="num">SECTOR ${pad(i + 1)} · ${esc(s.level.toUpperCase())}</span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><small>${TOOLS_PER_SECTOR} tools · Tools ${(i * TOOLS_PER_SECTOR) + 1}–${(i + 1) * TOOLS_PER_SECTOR}</small><button class="btn small" data-sector="${i + 1}" aria-label="Explore sector ${pad(i + 1)}: ${esc(s.short)}">Explore Sector</button></article>`).join("");

  $("#chips").innerHTML = `<button class="chip on" data-sector="all">All Sectors</button>` + SECTORS.map((s, i) => `<button class="chip" data-sector="${i + 1}">${esc(s.short)}</button>`).join("");

  const apps = [["virus", "Viral Genomics", "Understanding viral genome organization, identifying viral genes, comparing viral sequences, detecting mutations, and investigating viral evolution."], ["flask", "Microbial Genomics", "Investigating bacterial and microbial genomes, identifying genes, analyzing genomic diversity, and comparing microbial strains."], ["dna", "Molecular Genetics", "Studying genetic variations, gene organization, nucleotide sequences, and protein-coding regions."], ["tree", "Evolutionary Biology", "Investigating genetic relationships, constructing phylogenetic trees, and studying evolutionary patterns."]];
  $("#apps").innerHTML = apps.map((a, i) => `<div class="box reveal" style="--accent:${SECTORS[i * 2].color}"><div class="ico">${svg(a[0])}</div><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join("");

  // Workflow: one step per sector, in order
  const flow = ["Obtain, open, and validate genome sequences.", "Check and clean raw sequencing data.", "Reconstruct genomes from reads.", "Identify unknown genomes and classify them.", "Locate ORFs, genes, and genomic features.", "Characterize proteins, domains, and functions.", "Compare genomes and align sequences.", "Infer evolutionary relationships and selection.", "Detect mutations and study population diversity.", "Explore viral identity, resistance, and mobile elements."];
  $("#flow").innerHTML = SECTORS.map((s, i) => `<li class="reveal" style="--accent:${s.color}"><div class="ico">${svg(s.icon)}</div><h3>${esc(s.short)}</h3><p>${flow[i]}</p><button class="chip" data-sector="${i + 1}">View Sector ${pad(i + 1)}</button></li>`).join("");
}

// ---------- Sector information panel (shown when one sector is selected) ----------
function renderSectorInfo() {
  const box = $("#sector-info");
  if (state.sector === "all") { box.hidden = true; box.innerHTML = ""; return; }
  const i = +state.sector - 1, s = SECTORS[i];
  box.hidden = false;
  box.style.setProperty("--accent", s.color);
  box.innerHTML = `<div class="ico">${svg(s.icon)}</div><div>
    <span class="num">SECTOR ${pad(i + 1)} · ${esc(s.level.toUpperCase())} · TOOLS ${i * TOOLS_PER_SECTOR + 1}–${(i + 1) * TOOLS_PER_SECTOR}</span>
    <h3>${esc(s.title)}</h3>
    <p><b>Objective:</b> ${esc(s.objective)}</p>
    <p><b>Scientific software:</b> ${s.software.map(x => `<span class="sw">${esc(x)}</span>`).join("")}</p>
    ${s.gain ? `<p><b>What you will gain:</b> ${esc(s.gain)}</p>` : ""}
  </div>`;
}

// ---------- Tool cards ----------
function cardHTML(t) {
  const s = SECTORS[t.sectorId - 1], ready = isReady(t), u = safeUrl(t.link);
  return `<article class="card" style="--accent:${s.color}">
    <div class="ico">${iconHTML(t)}</div>
    <div class="meta"><span class="tag num">Tool ${pad(t.id)}</span><span class="tag">${esc(s.short)}</span></div>
    <h3>${hl(t.name)}</h3>
    <p>${hl(t.description)}</p>
    <div class="acts">
      <button class="btn small" data-open="${t.id}" aria-label="View details for ${esc(t.name)}">View Details</button>
      ${ready ? `<a class="btn small go" href="${esc(u)}"${linkAttrs(u)}>Open Tool</a>` : `<span class="badge soon">Link coming soon</span>`}
    </div>
  </article>`;
}
function emptyHTML(title, text) { return `<h3>${title}</h3><p>${text}</p>`; }

function apply() {
  terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = genomeTools.filter(t =>
    (state.sector === "all" || t.sectorId === +state.sector) &&
    (state.link === "all" || (state.link === "ready") === isReady(t)) &&
    terms.every(w => t._search.includes(w)));
  if (state.sort === "az") list.sort((x, y) => x.name.localeCompare(y.name));
  else if (state.sort === "za") list.sort((x, y) => y.name.localeCompare(x.name));
  else list.sort((x, y) => x.id - y.id);

  $("#grid").innerHTML = list.map(cardHTML).join("");
  $("#count").textContent = `Showing ${list.length} of ${genomeTools.length} tools`;
  $("#clear").hidden = !state.q;
  const empty = $("#empty");
  empty.hidden = list.length > 0;
  if (!list.length) {
    empty.innerHTML = terms.length ? emptyHTML("No matching tools found", "Try a different keyword, check the spelling, or clear the search.")
      : emptyHTML("No tools in this filter", "Try selecting a different sector or link status.");
  }
  renderSectorInfo();
  document.querySelectorAll("#chips .chip").forEach(c => c.classList.toggle("on", c.dataset.sector === String(state.sector)));
}

// ---------- Tool details modal ----------
let lastFocus = null;
function sec(title, val) { return `<div class="dsec"><h4>${title}</h4><p>${esc(val)}</p></div>`; }

function openTool(id, fromRelated) {
  const t = genomeTools.find(x => x.id === +id); if (!t) return;
  const s = SECTORS[t.sectorId - 1], ready = isReady(t), u = safeUrl(t.link);
  if (!fromRelated) lastFocus = document.activeElement;
  // Related tools = the closest tools in the same sector
  const rel = genomeTools.filter(o => o.sectorId === t.sectorId && o.id !== t.id).sort((a, b) => Math.abs(a.id - t.id) - Math.abs(b.id - t.id)).slice(0, 4).sort((a, b) => a.id - b.id);
  $("#m-body").innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a> &gt; <a href="#sectors">Scientific Sectors</a> &gt; <button data-sector="${t.sectorId}">${esc(s.short)}</button> &gt; <span>${esc(t.name)}</span></nav>
    <div class="dhead" style="--accent:${s.color}"><div class="ico">${iconHTML(t)}</div><div><h2 id="m-title">${esc(t.name)}</h2><span class="tag num">Tool ${pad(t.id)}</span> <span class="tag">Sector ${pad(t.sectorId)} · ${esc(s.level)}</span> <span class="badge ${ready ? "ok" : "soon"}">${ready ? "Link ready" : "Link coming soon"}</span></div></div>
    ${sec("Description &amp; Function", t.description)}
    ${sec("How Can I Use This Tool in PhD Virology Research?", t.phdApplication)}
    <div class="dsec"><h4>Scientific Software in This Sector</h4><p>${s.software.map(x => `<span class="sw">${esc(x)}</span>`).join("")}</p></div>
    <div class="dsec"><h4>Tool Link</h4><div class="links">${ready ? `<a href="${esc(u)}"${linkAttrs(u)}>Open Tool</a>` : "<span>Tool link: Coming Soon</span>"}</div></div>
    <div class="dsec"><h4>Related Tools in This Sector</h4><div class="rel">${rel.map(o => `<button data-open="${o.id}" data-rel="1">${pad(o.id)} · ${esc(o.name)}</button>`).join("")}</div></div>`;
  $("#modal").hidden = false; document.body.classList.add("lock");
  $(".panel").scrollTop = 0; $("#modal").scrollTop = 0; $(".panel").focus();
}
function closeTool() { $("#modal").hidden = true; document.body.classList.remove("lock"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
function closeToolQuiet() { if (!$("#modal").hidden) { $("#modal").hidden = true; document.body.classList.remove("lock"); } }

function setSector(v) {
  state.sector = v; closeToolQuiet(); apply();
  $("#tools").scrollIntoView({ behavior: "smooth" });
}

// ---------- Events ----------
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]"); if (o) return openTool(o.dataset.open, !!o.dataset.rel);
  const s = e.target.closest("[data-sector]"); if (s) return setSector(s.dataset.sector);
  if (e.target.closest("#modal a[href^='#']")) closeToolQuiet();
  if (e.target === $("#modal") || e.target.closest("#m-close")) closeTool();
  if (e.target.closest("#menu a")) { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#modal").hidden) closeTool(); });
$("#q").addEventListener("input", e => { state.q = e.target.value.trim(); apply(); });
$("#clear").addEventListener("click", () => { $("#q").value = ""; state.q = ""; apply(); $("#q").focus(); });
$("#f-avail").addEventListener("change", e => { state.link = e.target.value; apply(); });
$("#f-sort").addEventListener("change", e => { state.sort = e.target.value; apply(); });
$("#burger").addEventListener("click", () => { const o = $("#menu").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); });

// ---------- Decorative DNA helix (hero) ----------
function helix() {
  let a = "", b = "", r = "";
  for (let i = 0; i <= 40; i++) {
    const y = i * 15, d = 45 * Math.sin(i * 0.45), x1 = 100 + d, x2 = 100 - d;
    a += (i ? "L" : "M") + x1.toFixed(1) + " " + y + " "; b += (i ? "L" : "M") + x2.toFixed(1) + " " + y + " ";
    if (i % 2 === 0) r += `<line x1="${x1.toFixed(1)}" y1="${y}" x2="${x2.toFixed(1)}" y2="${y}"/>`;
  }
  $("#helix").innerHTML = `<g fill="none" stroke="#8FE3DF" stroke-width="3" stroke-linecap="round"><path d="${a}"/><path d="${b}"/></g><g stroke="#fff" stroke-width="2" opacity=".6">${r}</g>`;
}

// ---------- Start ----------
buildStatic(); apply(); helix();
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
} else document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
